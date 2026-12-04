/* UI compartilhada: header, cards, catálogo, PDP, sacola, gaveta.
   A voz (copy dos botões e mensagens) vem de LOJA em dados.js. */
import {
  $, $$, brl, wa, bindWhatsApp, imgTag, esc, srcset, formatarCep,
  mensagemProduto, toast, boot, criarCarrinho, fretePorCep,
} from './kit.js';

export { brl, wa, boot, criarCarrinho, toast, $, $$, bindWhatsApp };

const ICON_BAG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 8h12l-1 13H7L6 8z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>`;
const ICON_WA = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>`;
const ICON_SEARCH = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>`;

export function precoHTML(p) {
  if (p.precoDe && p.precoDe > p.preco) {
    return `<span class="pr"><s class="de">${brl(p.precoDe)}</s> <b>${brl(p.preco)}</b></span>`;
  }
  return `<span class="pr"><b>${brl(p.preco)}</b></span>`;
}

export function tagsHTML(p) {
  const t = [];
  if (p.novo) t.push(`<span class="tag">Chegou agora</span>`);
  if (p.promo && p.precoDe) t.push(`<span class="tag promo">Promo</span>`);
  const baixo = Object.values(p.estoque || {}).reduce((s, n) => s + n, 0);
  if (baixo > 0 && baixo <= 2) t.push(`<span class="tag estoque">últimas peças</span>`);
  return t.length ? `<div class="tags">${t.join('')}</div>` : '';
}

export function cardHTML(p, prefix = '') {
  const foto = p.fotos[0];
  const href = `${prefix}produto.html?id=${encodeURIComponent(p.id)}`;
  const cores = (p.cores || []).slice(0, 5).map((c) => `<i style="background:${c.hex}" title="${esc(c.nome)}"></i>`).join('');
  return `<a class="pcard" href="${href}" data-id="${p.id}">
    <div class="ph">${tagsHTML(p)}${imgTag(foto, p.nome, '(min-width:800px) 25vw, 50vw', 'loading="lazy" decoding="async"')}</div>
    <div class="meta"><h3>${esc(p.nome)}</h3>${precoHTML(p)}${cores ? `<div class="cores">${cores}</div>` : ''}</div>
  </a>`;
}

export function estoqueDe(p, tamanho, cor) {
  const k = `${tamanho}-${cor}`;
  if (p.estoque && k in p.estoque) return p.estoque[k];
  return 4;
}

export function iniciarLoja(LOJA, PRODUTOS) {
  const cart = criarCarrinho(LOJA);
  const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));

  const atualizarBadges = () => {
    const n = cart.totais().nItens;
    $$('[data-cart-count]').forEach((el) => {
      el.dataset.n = n;
      el.textContent = n || '';
    });
    const drawer = $('#drawer-list');
    if (drawer) renderDrawer(drawer, cart, mapa, LOJA);
    const foot = $('#drawer-foot');
    if (foot) {
      const t = cart.totais();
      foot.innerHTML = t.nItens
        ? `<div class="row total" style="display:flex;justify-content:space-between;font-weight:800;margin-bottom:8px"><span>Total</span><span>${brl(t.subtotal)}</span></div>
           <a class="btn btn-dark" href="sacola.html">${esc(LOJA.ctaSacola)}</a>`
        : `<p class="msg">${esc(LOJA.sacolaVazia)}</p>`;
    }
  };
  cart.onChange(atualizarBadges);

  const toggle = $('#nav-toggle');
  const hd = $('.hd');
  if (toggle && hd) toggle.addEventListener('click', () => {
    const open = hd.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });

  const bagBtns = $$('[data-open-cart]');
  bagBtns.forEach((b) => b.addEventListener('click', (e) => {
    if (b.getAttribute('href') === 'sacola.html' && matchMedia('(min-width:900px)').matches) return;
    if (b.hasAttribute('data-force-page')) return;
    e.preventDefault();
    abrirDrawer(true);
  }));

  atualizarBadges();
  bindWhatsApp();

  return { cart, mapa, atualizarBadges, add: (item, msg) => { cart.add(item); toast(msg || LOJA.toastAdd); } };
}

export function abrirDrawer(on) {
  const bg = $('.drawer-bg'); const dr = $('.drawer');
  if (!bg || !dr) {
    if (on) location.href = 'sacola.html';
    return;
  }
  bg.classList.toggle('on', on);
  dr.classList.toggle('on', on);
  dr.setAttribute('aria-hidden', on ? 'false' : 'true');
  document.body.style.overflow = on ? 'hidden' : '';
}

function renderDrawer(list, cart, mapa, LOJA) {
  const itens = cart.get().itens;
  if (!itens.length) {
    list.innerHTML = `<p class="msg" style="padding:24px 0">${esc(LOJA.sacolaVazia)}</p>`;
    return;
  }
  list.innerHTML = itens.map((i, idx) => {
    const { src } = srcset(i.foto);
    return `<article class="cline" style="grid-template-columns:64px 1fr;padding:12px 0">
      <img src="${src}" alt="${esc(i.nome)}" width="64" height="80">
      <div>
        <h3>${esc(i.nome)}</h3>
        <p class="msg">${esc(i.corNome)} · ${esc(i.tamanho)} · ${i.qtd}x</p>
        <p><b>${brl(i.preco * i.qtd)}</b></p>
        <button type="button" class="btn btn-sm btn-line" data-rm="${idx}" style="margin-top:6px">Tirar</button>
      </div>
    </article>`;
  }).join('');
  list.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => cart.remove(+b.dataset.rm)));
}

export function drawerHTML(LOJA) {
  return `<div class="drawer-bg" id="drawer-bg" hidden-ok></div>
  <aside class="drawer" id="drawer" aria-hidden="true" role="dialog" aria-label="${esc(LOJA.sacolaLabel)}">
    <header>
      <strong>${esc(LOJA.sacolaLabel)}</strong>
      <button type="button" class="icon-btn" data-close-drawer aria-label="Fechar">${esc('✕')}</button>
    </header>
    <div class="list" id="drawer-list"></div>
    <footer id="drawer-foot"></footer>
  </aside>`;
}

export function bindDrawer() {
  const bg = $('#drawer-bg'); const close = $('[data-close-drawer]');
  if (bg) { bg.hidden = false; bg.addEventListener('click', () => abrirDrawer(false)); }
  if (close) close.addEventListener('click', () => abrirDrawer(false));
}

export function iniciarCatalogo(LOJA, PRODUTOS) {
  const box = $('#catalogo');
  if (!box) return;
  const params = new URLSearchParams(location.search);
  const st = {
    q: params.get('q') || '',
    cat: params.get('cat') || '',
    tam: params.get('tam') || '',
    cor: params.get('cor') || '',
    faixa: params.get('faixa') || '',
    tag: params.get('tag') || '',
    sort: params.get('sort') || 'destaques',
  };

  const cats = [...new Set(PRODUTOS.flatMap((p) => p.cats))];
  const cores = [];
  const seenC = new Set();
  PRODUTOS.forEach((p) => p.cores.forEach((c) => { if (!seenC.has(c.id)) { seenC.add(c.id); cores.push(c); } }));
  const tams = [...new Set(PRODUTOS.flatMap((p) => p.tamanhos))];
  const faixas = LOJA.faixasPreco;
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  const filtrar = () => {
    let list = PRODUTOS.slice();
    if (st.q) {
      const q = norm(st.q);
      list = list.filter((p) => norm(p.nome + ' ' + (p.tags || []).join(' ') + ' ' + p.cats.join(' ') + ' ' + (p.resumo || '')).includes(q));
    }
    if (st.cat) list = list.filter((p) => p.cats.includes(st.cat));
    if (st.tam) list = list.filter((p) => p.tamanhos.includes(st.tam) && p.cores.some((c) => estoqueDe(p, st.tam, c.id) > 0));
    if (st.cor) list = list.filter((p) => p.cores.some((c) => c.id === st.cor));
    if (st.tag === 'novo') list = list.filter((p) => p.novo);
    if (st.tag === 'promo') list = list.filter((p) => p.promo);
    if (st.faixa) {
      const f = faixas.find((x) => x.id === st.faixa);
      if (f) list = list.filter((p) => p.preco >= f.min && p.preco <= f.max);
    }
    if (st.sort === 'menor') list.sort((a, b) => a.preco - b.preco);
    else if (st.sort === 'maior') list.sort((a, b) => b.preco - a.preco);
    else if (st.sort === 'novo') list.sort((a, b) => Number(!!b.novo) - Number(!!a.novo));
    return list;
  };

  const syncUrl = () => {
    const u = new URL(location.href);
    Object.entries(st).forEach(([k, v]) => { if (v && !(k === 'sort' && v === 'destaques')) u.searchParams.set(k, v); else u.searchParams.delete(k); });
    history.replaceState(null, '', u);
  };

  const nExtras = () => ['tam', 'cor', 'faixa', 'tag'].filter((k) => st[k]).length;
  const chip = (label, on, attr) => `<button type="button" class="chip" aria-pressed="${on}" ${attr}>${esc(label)}</button>`;
  const sel = (v, l) => `<option value="${v}"${st.sort === v ? ' selected' : ''}>${l}</option>`;

  const filtros = $('#filtros');
  filtros.innerHTML = `
    <div class="chips cat-row" role="group" aria-label="Categorias">
      ${chip(LOJA.todasCats || 'Todas', !st.cat, 'data-cat=""')}
      ${cats.map((c) => chip(c, st.cat === c, `data-cat="${esc(c)}"`)).join('')}
    </div>
    <div class="toolbar">
      <button type="button" class="chip" id="btn-filtros" aria-expanded="false" aria-controls="painel-filtros">Filtros<span id="btn-filtros-n"></span></button>
      <span id="loja-count" aria-live="polite"></span>
      <label class="sr" for="ordenar">Ordenar</label>
      <select id="ordenar" class="sel">${sel('destaques', 'Destaques')}${sel('menor', 'Menor preço')}${sel('maior', 'Maior preço')}${sel('novo', 'Novidades')}</select>
    </div>
    <div class="painel" id="painel-filtros" hidden>
      <div class="filtros-row"><span class="lb">Tamanho</span>
        ${chip('Todos', !st.tam, 'data-tam=""')}${tams.map((t) => chip(t, st.tam === t, `data-tam="${esc(t)}"`)).join('')}</div>
      <div class="filtros-row"><span class="lb">Cor</span>
        ${chip('Todas', !st.cor, 'data-cor=""')}
        ${cores.map((c) => `<button type="button" class="dotc" style="background:${c.hex}" aria-pressed="${st.cor === c.id}" data-cor="${c.id}" title="${esc(c.nome)}" aria-label="${esc(c.nome)}"></button>`).join('')}</div>
      <div class="filtros-row"><span class="lb">Preço</span>
        ${chip('Qualquer', !st.faixa, 'data-faixa=""')}${faixas.map((f) => chip(f.nome, st.faixa === f.id, `data-faixa="${f.id}"`)).join('')}</div>
      <div class="filtros-row"><span class="lb">Recorte</span>
        ${chip('Novidades', st.tag === 'novo', 'data-tag="novo"')}${chip('Promoção', st.tag === 'promo', 'data-tag="promo"')}</div>
      <button type="button" class="btn btn-line btn-sm" id="limpar">Limpar filtros</button>
    </div>`;

  const grid = $('#loja-grid');
  const render = () => {
    const list = filtrar();
    $('#loja-count').textContent = `${list.length} ${list.length === 1 ? 'peça' : 'peças'}`;
    const n = nExtras();
    $('#btn-filtros-n').textContent = n ? ` · ${n}` : '';
    $('#btn-filtros').classList.toggle('is-on', n > 0);
    $('#limpar').hidden = !(n || st.cat || st.q);
    grid.innerHTML = list.length
      ? list.map((p) => cardHTML(p)).join('')
      : `<div class="vazio" style="grid-column:1/-1"><p>Nenhuma peça com esse recorte. Tire um filtro ou busque por outra palavra.</p></div>`;
  };

  const marcar = () => {
    filtros.querySelectorAll('[data-cat]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === st.cat)));
    filtros.querySelectorAll('[data-tam]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tam === st.tam)));
    filtros.querySelectorAll('[data-cor]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.cor || '') === st.cor)));
    filtros.querySelectorAll('[data-faixa]').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.faixa || '') === st.faixa)));
    filtros.querySelectorAll('[data-tag]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tag === st.tag)));
    const q = $('#hd-q'); if (q && q.value !== st.q) q.value = st.q;
    $('#ordenar').value = st.sort;
  };
  const aplicar = (patch, toggle = false) => {
    Object.entries(patch).forEach(([k, v]) => { st[k] = toggle && st[k] === v ? '' : v; });
    syncUrl(); marcar(); render();
  };

  filtros.addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.id === 'btn-filtros') {
      const open = $('#painel-filtros').hidden;
      $('#painel-filtros').hidden = !open;
      b.setAttribute('aria-expanded', String(open));
    } else if (b.id === 'limpar') aplicar({ q: '', cat: '', tam: '', cor: '', faixa: '', tag: '' });
    else if ('cat' in b.dataset) aplicar({ cat: b.dataset.cat });
    else if ('tam' in b.dataset) aplicar({ tam: b.dataset.tam });
    else if ('cor' in b.dataset) aplicar({ cor: b.dataset.cor });
    else if ('faixa' in b.dataset) aplicar({ faixa: b.dataset.faixa });
    else if ('tag' in b.dataset) aplicar({ tag: b.dataset.tag }, true);
  });
  $('#ordenar').addEventListener('change', (e) => aplicar({ sort: e.target.value }));
  if (nExtras()) { $('#painel-filtros').hidden = false; $('#btn-filtros').setAttribute('aria-expanded', 'true'); }

  const busca = $('#hd-q');
  if (busca) {
    busca.value = st.q;
    busca.addEventListener('input', () => aplicar({ q: busca.value }));
    busca.closest('form')?.addEventListener('submit', (e) => { e.preventDefault(); busca.blur(); box.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }

  marcar(); render();
  const api = { aplicar, irParaCatalogo: () => box.scrollIntoView({ behavior: 'smooth', block: 'start' }) };
  window.lojaCatalogo = api;
  return api;
}

export function iniciarProduto(LOJA, PRODUTOS, { cart }) {
  const id = new URLSearchParams(location.search).get('id');
  const p = PRODUTOS.find((x) => x.id === id) || PRODUTOS[0];
  if (!id || !PRODUTOS.find((x) => x.id === id)) {
    /* id inválido: cai no primeiro só se não havia query; senão volta à loja */
    if (!id) location.replace('index.html');
  }
  const mapa = Object.fromEntries(PRODUTOS.map((x) => [x.id, x]));
  let tam = p.tamanhos.find((t) => p.cores.some((c) => estoqueDe(p, t, c.id) > 0)) || p.tamanhos[0];
  let cor = p.cores.find((c) => estoqueDe(p, tam, c.id) > 0)?.id || p.cores[0].id;
  let fotoI = 0;

  const root = $('#pdp');
  if (!root) return;

  const pintar = () => {
    const foto = p.fotos[fotoI] || p.fotos[0];
    const qtdEst = estoqueDe(p, tam, cor);
    const corNome = p.cores.find((c) => c.id === cor)?.nome || cor;
    const thumbs = p.fotos.map((f, i) => `<button type="button" aria-current="${i===fotoI}" data-foto="${i}" aria-label="Foto ${i+1}">${imgTag(f, p.nome + ' — foto ' + (i+1), '72px')}</button>`).join('');
    const optsTam = p.tamanhos.map((t) => {
      const any = p.cores.some((c) => estoqueDe(p, t, c.id) > 0);
      return `<button type="button" class="opt" data-tam="${t}" aria-pressed="${t===tam}" ${any?'':'disabled'}>${t}</button>`;
    }).join('');
    const optsCor = p.cores.map((c) => {
      const n = estoqueDe(p, tam, c.id);
      return `<button type="button" class="opt" data-cor="${c.id}" aria-pressed="${c.id===cor}" ${n?'':'disabled'}><i class="dotc" style="background:${c.hex};display:inline-block;margin-right:6px;vertical-align:middle"></i>${esc(c.nome)}${n?'':' (esgotado)'}</button>`;
    }).join('');

    const outros = PRODUTOS.filter((x) => x.id !== p.id);
    const rel = [...outros.filter((x) => x.cats.some((c) => p.cats.includes(c))), ...outros.filter((x) => !x.cats.some((c) => p.cats.includes(c)))].slice(0, 4);
    const look = (p.look || []).map((lid) => mapa[lid]).filter(Boolean);

    const avs = (p.avaliacoes || []).map((a) => `
      <article data-trocar="TROCAR">
        <p class="stars" aria-label="${a.nota} de 5">${'★'.repeat(a.nota)}${'☆'.repeat(5-a.nota)}</p>
        <p>${esc(a.texto)}</p>
        <footer style="margin-top:8px;font-size:.88rem"><b>${esc(a.nome)}</b> · ${esc(a.contexto)} · ${esc(a.data)}</footer>
      </article>`).join('');

    const guiaRows = (LOJA.guia || []).map((r) => `<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('');

    root.innerHTML = `
      <div class="gal">
        <div class="thumbs">${thumbs}</div>
        <div class="zoom-box" id="zoom" title="Toque para aproximar">${imgTag(foto, p.nome, '(min-width:900px) 46vw, 100vw')}</div>
      </div>
      <div class="pdp-info">
        <p class="eyebrow">${esc(p.cats[0] || '')}${p.novo ? ' · chegou agora' : ''}</p>
        <h1>${esc(p.nome)}</h1>
        ${precoHTML(p)}
        <p class="lead" style="margin-top:14px;color:var(--ink2);max-width:38em">${esc(p.resumo)}</p>
        <div class="vars">
          <div><p>Tamanho</p><div class="opts" id="opts-tam">${optsTam}</div></div>
          <div><p>Cor</p><div class="opts" id="opts-cor">${optsCor}</div></div>
          <p class="aviso-estoque" id="est-msg">${qtdEst<=0?'Esgotado nesta combinação.':qtdEst<=2?esc(LOJA.estoqueBaixo.replace('{n}', String(qtdEst))):esc(LOJA.estoqueOk)}</p>
        </div>
        <div class="pdp-actions">
          <button type="button" class="btn btn-dark" id="btn-add" ${qtdEst ? '' : 'disabled'}>${esc(LOJA.ctaAdd)}</button>
          <a class="btn btn-wa" id="btn-wa-prod" target="_blank" rel="noopener">${ICON_WA} ${esc(LOJA.ctaWaProduto)}</a>
        </div>
        <div class="tabs">
          <details open><summary>A peça</summary><div class="in">${esc(p.descricao)}</div></details>
          <details><summary>Composição e cuidados</summary><div class="in"><p>${esc(p.composicao)}</p><p style="margin-top:8px">${esc(p.cuidados)}</p></div></details>
          <details id="guia"><summary>Guia de medidas</summary><div class="in">
            <p style="margin-bottom:10px">${esc(LOJA.guiaIntro)}</p>
            <table class="guia"><thead></thead><tbody>${guiaRows}</tbody></table>
          </div></details>
          <details><summary>Avaliações (exemplos · TROCAR)</summary><div class="in rev">${avs || '<p>Ainda vamos trocar pelos depoimentos reais.</p>'}</div></details>
        </div>
      </div>`;

    if (look.length) {
      const sec = document.createElement('section');
      sec.className = 'pdp-look';
      sec.style.gridColumn = '1 / -1';
      sec.innerHTML = `<h2 style="font-family:var(--f-display);font-size:clamp(1.5rem,3vw,2.2rem);margin:10px 0 8px">${esc(LOJA.lookTitulo)}</h2>
        <p style="color:var(--ink2);margin-bottom:12px">${esc(LOJA.lookTexto)}</p>
        <div class="look-row">${look.map((l) => cardHTML(l)).join('')}</div>
        <button type="button" class="btn btn-line" id="btn-look" style="margin-top:16px">${esc(LOJA.ctaLook)} · ${brl(p.preco + look.reduce((s,l)=>s+l.preco,0))}</button>`;
      root.appendChild(sec);
      $('#btn-look')?.addEventListener('click', () => {
        const pecas = [p, ...look];
        pecas.forEach((peca) => {
          const t = peca.tamanhos.includes(tam) ? tam : peca.tamanhos[0];
          const c = peca.cores[0];
          if (estoqueDe(peca, t, c.id) <= 0) return;
          cart.add({ id: peca.id, nome: peca.nome, preco: peca.preco, tamanho: t, cor: c.id, corNome: c.nome, foto: peca.fotos[0], max: estoqueDe(peca, t, c.id) });
        });
        toast(LOJA.toastLook);
        abrirDrawer(true);
      });
    }

    if (rel.length) {
      const sec = document.createElement('section');
      sec.style.gridColumn = '1 / -1';
      sec.innerHTML = `<h2 style="font-family:var(--f-display);font-size:clamp(1.5rem,3vw,2.2rem);margin:28px 0 14px">${esc(LOJA.relTitulo)}</h2>
        <div class="rel-grid">${rel.map((l) => cardHTML(l)).join('')}</div>`;
      root.appendChild(sec);
    }

    const zoom = $('#zoom');
    zoom?.addEventListener('click', () => zoom.classList.toggle('is-zoom'));
    zoom?.addEventListener('mousemove', (e) => {
      if (!zoom.classList.contains('is-zoom')) return;
      const r = zoom.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      const img = zoom.querySelector('img');
      if (img) img.style.transformOrigin = `${x}% ${y}%`;
    });
    $$('[data-foto]', root).forEach((b) => b.addEventListener('click', () => { fotoI = +b.dataset.foto; pintar(); }));
    $$('[data-tam]', root).forEach((b) => b.addEventListener('click', () => { tam = b.dataset.tam; if (estoqueDe(p, tam, cor) <= 0) { const c2 = p.cores.find((c) => estoqueDe(p, tam, c.id) > 0); if (c2) cor = c2.id; } pintar(); }));
    $$('[data-cor]', root).forEach((b) => b.addEventListener('click', () => { cor = b.dataset.cor; pintar(); }));

    const msgWa = mensagemProduto({
      vendedora: LOJA.vendedora, loja: LOJA.nomeCurto || LOJA.nome,
      nomePeca: p.nome, tamanho: tam, corNome, preco: p.preco, tom: LOJA.tom,
      reserva: LOJA.reservaFrase,
    });
    const waBtn = $('#btn-wa-prod');
    if (waBtn) { waBtn.href = wa(msgWa); waBtn.target = '_blank'; waBtn.rel = 'noopener'; }

    $('#btn-add')?.addEventListener('click', () => {
      if (estoqueDe(p, tam, cor) <= 0) return;
      cart.add({ id: p.id, nome: p.nome, preco: p.preco, tamanho: tam, cor, corNome, foto: p.fotos[0], max: estoqueDe(p, tam, cor) });
      toast(LOJA.toastAdd);
      abrirDrawer(true);
    });
  };

  pintar();
  document.title = `${p.nome} · ${LOJA.nome}`;
}

export function iniciarSacola(LOJA, PRODUTOS, { cart }) {
  const root = $('#sacola');
  if (!root) return;
  const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));

  const render = () => {
    const st = cart.get();
    const t = cart.totais();
    if (!st.itens.length) {
      root.innerHTML = `<div class="vazio"><h1 style="font-family:var(--f-display);font-size:2rem;margin-bottom:10px">${esc(LOJA.sacolaLabel)}</h1><p>${esc(LOJA.sacolaVazia)}</p><a class="btn btn-dark" href="index.html#catalogo" style="margin-top:18px">${esc(LOJA.ctaVoltarLoja)}</a></div>`;
      return;
    }
    const linhas = st.itens.map((i, idx) => {
      const p = mapa[i.id];
      const { src } = srcset(i.foto);
      const tams = (p?.tamanhos || [i.tamanho]).map((x) => {
        const n = p ? estoqueDe(p, x, i.cor) : 1;
        return `<option value="${x}" ${x===i.tamanho?'selected':''} ${n?'':'disabled'}>${x}${n?'':' (esgotado)'}</option>`;
      }).join('');
      const cores = (p?.cores || [{ id: i.cor, nome: i.corNome }]).map((c) => {
        const n = p ? estoqueDe(p, i.tamanho, c.id) : 1;
        return `<option value="${c.id}" ${c.id===i.cor?'selected':''} ${n?'':'disabled'}>${esc(c.nome)}${n?'':' (esgotado)'}</option>`;
      }).join('');
      return `<article class="cline" data-i="${idx}">
        <img src="${src}" alt="${esc(i.nome)}" width="92" height="118">
        <div>
          <h3><a href="produto.html?id=${i.id}">${esc(i.nome)}</a></h3>
          <div class="vars-mini">
            <label class="sr" for="tam-${idx}">Tamanho</label>
            <select id="tam-${idx}" data-var="tamanho">${tams}</select>
            <label class="sr" for="cor-${idx}">Cor</label>
            <select id="cor-${idx}" data-var="cor">${cores}</select>
            <div class="qty">
              <button type="button" data-q="-1" aria-label="Diminuir">−</button>
              <span>${i.qtd}</span>
              <button type="button" data-q="1" aria-label="Aumentar">+</button>
            </div>
          </div>
          <button type="button" class="btn btn-sm btn-line" data-rm="${idx}">Remover</button>
        </div>
        <div><b>${brl(i.preco * i.qtd)}</b></div>
      </article>`;
    }).join('');

    const fr = t.freteInfo;
    const freteMsg = st.entrega === 'retirar'
      ? LOJA.freteRetirada
      : (!fr.ok ? (fr.msg || 'Informe o CEP para calcular a entrega.')
        : (fr.gratis
          ? `${LOJA.freteGratisTxt} · ${fr.area}, ${fr.prazo}.`
          : `Entrega em ${fr.area}: ${brl(fr.valor)} · ${fr.prazo}.`));

    root.innerHTML = `
      <div>
        <h1 style="font-family:var(--f-display);font-size:clamp(1.8rem,3vw,2.6rem);margin-bottom:8px">${esc(LOJA.sacolaLabel)}</h1>
        <p class="msg" style="margin-bottom:16px">${esc(LOJA.sacolaIntro)}</p>
        ${linhas}
      </div>
      <aside class="resumo" id="resumo">
        <h2>Seu pedido</h2>
        <div class="row"><span>Subtotal</span><span>${brl(t.subtotal)}</span></div>
        <div class="row"><span>Desconto</span><span>${t.desconto ? '−' + brl(t.desconto) : '—'}</span></div>
        <div class="row"><span>Frete</span><span>${st.entrega==='retirar' || (fr.ok && fr.valor===0) ? 'grátis' : (fr.ok ? brl(t.frete) : '—')}</span></div>
        <div class="row total"><span>Total</span><span>${brl(t.total)}</span></div>

        <div class="field">
          <span>Cupom</span>
          <div class="cupom-row">
            <input id="cupom" value="${esc(st.cupom)}" placeholder="${esc(LOJA.placeholderCupom)}" autocomplete="off">
            <button type="button" class="btn btn-sm btn-line" id="btn-cupom">Aplicar</button>
          </div>
          <p class="msg ${t.cupomOk?'ok':(st.cupom?'err':'')}" id="cupom-msg">${esc(t.cupomMsg || LOJA.textoCupom)}</p>
        </div>

        <div class="field">
          <span>Como você prefere receber</span>
          <div class="radio-row">
            <label><input type="radio" name="ent" value="retirar" ${st.entrega==='retirar'?'checked':''}> ${esc(LOJA.labelRetirar)}</label>
            <label><input type="radio" name="ent" value="entregar" ${st.entrega==='entregar'?'checked':''}> ${esc(LOJA.labelEntregar)}</label>
          </div>
        </div>
        <div class="field" id="cep-wrap" style="${st.entrega==='entregar'?'':'display:none'}">
          <span>CEP da entrega</span>
          <input id="cep" inputmode="numeric" value="${esc(formatarCep(st.cep))}" placeholder="00000-000" maxlength="9">
          <p class="msg ${fr.ok?'ok':''}" id="cep-msg">${esc(freteMsg)}</p>
        </div>
        <p class="msg" id="ret-msg" style="${st.entrega==='retirar'?'':'display:none'}">${esc(LOJA.freteRetirada)}</p>

        <div class="field"><span>Seu nome</span><input id="nome" value="${esc(st.nome)}" placeholder="${esc(LOJA.placeholderNome)}" autocomplete="name"></div>
        <div class="field"><span>Bairro</span><input id="bairro" value="${esc(st.bairro)}" placeholder="${esc(LOJA.placeholderBairro)}"></div>
        <div class="field"><span>Observação</span><textarea id="obs" rows="3" placeholder="${esc(LOJA.placeholderObs)}">${esc(st.obs)}</textarea></div>

        <p class="msg">${esc(LOJA.pagamentoAviso)}</p>
        <a class="btn btn-wa" id="btn-wa-pedido" target="_blank" rel="noopener">${ICON_WA} ${esc(LOJA.ctaWaPedido)}</a>
      </aside>`;

    root.querySelectorAll('[data-rm]').forEach((b) => b.addEventListener('click', () => cart.remove(+b.dataset.rm)));
    root.querySelectorAll('.cline').forEach((el) => {
      const idx = +el.dataset.i;
      el.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => cart.setQty(idx, st.itens[idx].qtd + +b.dataset.q)));
      const tamSel = el.querySelector('[data-var="tamanho"]');
      const corSel = el.querySelector('[data-var="cor"]');
      tamSel?.addEventListener('change', () => {
        const p = mapa[st.itens[idx].id];
        const tam = tamSel.value;
        const cor = st.itens[idx].cor;
        const cobj = p?.cores.find((c) => c.id === cor);
        cart.setVar(idx, { tamanho: tam, max: p ? estoqueDe(p, tam, cor) : 8 });
      });
      corSel?.addEventListener('change', () => {
        const p = mapa[st.itens[idx].id];
        const cor = corSel.value;
        const cobj = p?.cores.find((c) => c.id === cor);
        cart.setVar(idx, { cor, corNome: cobj?.nome || cor, max: p ? estoqueDe(p, st.itens[idx].tamanho, cor) : 8 });
      });
    });
    $('#btn-cupom')?.addEventListener('click', () => cart.setCupom($('#cupom').value));
    $('#cupom')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); cart.setCupom(e.target.value); } });
    $$('input[name="ent"]').forEach((r) => r.addEventListener('change', () => cart.setEntrega(r.value)));
    $('#cep')?.addEventListener('input', (e) => {
      e.target.value = formatarCep(e.target.value);
      cart.setCep(e.target.value);
    });
    const saveCli = () => cart.setCliente({ nome: $('#nome')?.value || '', bairro: $('#bairro')?.value || '', obs: $('#obs')?.value || '' });
    ['nome','bairro','obs'].forEach((id) => $('#'+id)?.addEventListener('change', saveCli));
    ['nome','bairro','obs'].forEach((id) => $('#'+id)?.addEventListener('blur', saveCli));

    const btn = $('#btn-wa-pedido');
    if (btn) {
      const atualizarLink = () => {
        if (st.entrega === 'entregar' && !t.freteInfo.ok) {
          btn.removeAttribute('href');
          btn.setAttribute('aria-disabled', 'true');
          return;
        }
        btn.removeAttribute('aria-disabled');
        btn.href = wa(cart.mensagem());
      };
      atualizarLink();
      btn.addEventListener('click', (e) => {
        cart.setCliente({ nome: $('#nome')?.value || '', bairro: $('#bairro')?.value || '', obs: $('#obs')?.value || '' }, { silent: true });
        const t2 = cart.totais();
        const st2 = cart.get();
        if (st2.entrega === 'entregar' && !t2.freteInfo.ok) {
          e.preventDefault();
          toast('Coloca o CEP para a gente calcular a entrega.');
          return;
        }
        if (!(st2.nome || '').trim()) {
          e.preventDefault();
          toast(LOJA.toastNome);
          $('#nome')?.focus();
          return;
        }
        btn.href = wa(cart.mensagem());
      });
    }
  };

  cart.onChange(render);
  render();
}
