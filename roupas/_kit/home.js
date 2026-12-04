/* Home modular das lojas (dez/2026): vitrines por categoria, ranking, look,
   faixas de preço e banners. Tudo lê PRODUTOS de dados.js; a página só marca
   onde cada vitrine entra com data-vitrine. */
import { cardHTML, estoqueDe, abrirDrawer } from './loja.js';
import { $, $$, brl, toast, esc, wa, imgTag } from './kit.js';

function escolher(PRODUTOS, spec) {
  const [tipo, valor = ''] = spec.split(':');
  const lista = valor.split(',').map((v) => v.trim()).filter(Boolean);
  if (tipo === 'cats') return PRODUTOS.filter((p) => p.cats.some((c) => lista.includes(c)));
  if (tipo === 'tag' && valor === 'novo') return PRODUTOS.filter((p) => p.novo);
  if (tipo === 'tag' && valor === 'promo') return PRODUTOS.filter((p) => p.promo);
  if (tipo === 'ids') {
    const m = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
    return lista.map((id) => m[id]).filter(Boolean);
  }
  if (tipo === 'ate') return PRODUTOS.filter((p) => p.preco <= Number(valor)).sort((a, b) => a.preco - b.preco);
  return PRODUTOS.slice();
}

export function pintarVitrine(el, PRODUTOS) {
  const max = Number(el.dataset.max || 10);
  const list = escolher(PRODUTOS, el.dataset.vitrine).slice(0, max);
  const rank = el.hasAttribute('data-rank');
  el.innerHTML = list.map((p, i) => (rank
    ? `<div class="rk">${cardHTML(p)}<span class="rk-n" aria-hidden="true">${i + 1}</span></div>`
    : cardHTML(p))).join('');
  const n = $(`[data-conta="${el.id}"]`);
  if (n) n.textContent = `${escolher(PRODUTOS, el.dataset.vitrine).length} peças`;
}

function setas() {
  $$('[data-rail]').forEach((box) => {
    const rail = document.getElementById(box.dataset.rail);
    if (!rail) return;
    const passo = () => Math.max(rail.clientWidth * 0.8, 200);
    box.querySelector('[data-prev]')?.addEventListener('click', () => rail.scrollBy({ left: -passo(), behavior: 'smooth' }));
    box.querySelector('[data-next]')?.addEventListener('click', () => rail.scrollBy({ left: passo(), behavior: 'smooth' }));
    const marcar = () => {
      const fim = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
      box.querySelector('[data-prev]')?.toggleAttribute('disabled', rail.scrollLeft <= 4);
      box.querySelector('[data-next]')?.toggleAttribute('disabled', fim);
    };
    rail.addEventListener('scroll', () => requestAnimationFrame(marcar), { passive: true });
    addEventListener('resize', marcar);
    setTimeout(marcar, 50);
  });
}

export function iniciarHome({ LOJA, PRODUTOS, api, cat }) {
  $$('[data-vitrine]').forEach((el) => pintarVitrine(el, PRODUTOS));
  setas();

  /* "ver todos" e atalhos de categoria que levam ao catálogo já filtrado */
  const base = { q: '', cat: '', tam: '', cor: '', faixa: '', tag: '' };
  $$('[data-ver]').forEach((a) => a.addEventListener('click', (e) => {
    if (!cat) return;
    e.preventDefault();
    const [tipo, v] = a.dataset.ver.split(':');
    if (tipo === 'cat') cat.aplicar({ ...base, cat: v });
    else if (tipo === 'tag') cat.aplicar({ ...base, tag: v });
    else if (tipo === 'faixa') cat.aplicar({ ...base, faixa: v });
    else cat.aplicar(base);
    cat.irParaCatalogo();
  }));

  /* cupom: copia e avisa */
  $$('[data-copiar]').forEach((b) => b.addEventListener('click', async () => {
    const c = b.dataset.copiar;
    try { await navigator.clipboard.writeText(c); } catch (_) { /* sem permissão: só avisa */ }
    toast(`Cupom ${c} copiado. Cole na sacola.`);
  }));

  /* look completo: põe as peças na sacola no primeiro tamanho com estoque */
  $$('[data-look-add]').forEach((b) => b.addEventListener('click', () => {
    const ids = b.dataset.lookAdd.split(',');
    const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
    let n = 0;
    ids.forEach((id) => {
      const p = mapa[id]; if (!p) return;
      for (const t of p.tamanhos) {
        const c = p.cores.find((cc) => estoqueDe(p, t, cc.id) > 0);
        if (c) { api.cart.add({ id: p.id, nome: p.nome, preco: p.preco, tamanho: t, cor: c.id, corNome: c.nome, foto: p.fotos[0], max: estoqueDe(p, t, c.id) }); n++; break; }
      }
    });
    if (n) { toast(LOJA.toastLook); abrirDrawer(true); }
  }));

  /* abas de faixa de preço (troca a vitrine) */
  $$('[data-abas]').forEach((grupo) => {
    const alvo = document.getElementById(grupo.dataset.abas);
    grupo.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-spec]');
      if (!b) return;
      grupo.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      alvo.dataset.vitrine = b.dataset.spec;
      pintarVitrine(alvo, PRODUTOS);
      alvo.scrollTo({ left: 0 });
    });
  });

  /* montador de kit (Giro): uma peça de cada grupo, desconto no conjunto */
  $$('[data-kit]').forEach((kit) => {
    const desc = Number(kit.dataset.desconto || 10) / 100;
    const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
    const grupos = $$('[data-kit-grupo]', kit);
    const escolha = {};
    const total = $('[data-kit-total]', kit);
    const btn = $('[data-kit-add]', kit);
    const pintar = () => {
      const ps = Object.values(escolha).map((id) => mapa[id]).filter(Boolean);
      const soma = ps.reduce((s, p) => s + p.preco, 0);
      const completo = ps.length === grupos.length;
      total.innerHTML = !ps.length ? `<b>Escolha uma peça de cada</b> <small>o desconto aparece quando o kit fecha</small>` : completo
        ? `<s>${brl(soma)}</s> <b>${brl(Math.round(soma * (1 - desc) * 100) / 100)}</b> <small>no kit</small>`
        : `<b>${brl(soma)}</b> <small>escolha ${grupos.length - ps.length} ${grupos.length - ps.length === 1 ? 'peça' : 'peças'}</small>`;
      btn.disabled = !completo;
    };
    grupos.forEach((g) => {
      const ids = g.dataset.kitGrupo.split(',');
      g.querySelector('.kit-ops').innerHTML = ids.map((id) => {
        const p = mapa[id]; if (!p) return '';
        return `<button type="button" class="kit-op" data-id="${p.id}" aria-pressed="false">${imgTag(p.fotos[0], p.nome, '96px', 'loading="lazy"')}<span>${esc(p.nome)}</span><b>${brl(p.preco)}</b></button>`;
      }).join('');
      g.addEventListener('click', (e) => {
        const b = e.target.closest('.kit-op'); if (!b) return;
        g.querySelectorAll('.kit-op').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        escolha[g.dataset.nome] = b.dataset.id;
        pintar();
      });
    });
    btn?.addEventListener('click', () => {
      const ids = Object.values(escolha);
      const ps = ids.map((id) => mapa[id]);
      const linhas = ps.map((p) => `• ${p.nome} (${brl(p.preco)})`).join('\n');
      const soma = ps.reduce((s, p) => s + p.preco, 0);
      const msg = `Oi, ${LOJA.vendedora}! Montei um kit no site ${LOJA.nomeCurto === 'Giro' ? 'do' : 'da'} ${LOJA.nomeCurto || LOJA.nome}:\n${linhas}\nTotal com ${Math.round(desc * 100)}% do kit: ${brl(Math.round(soma * (1 - desc) * 100) / 100)}.\nMe passa os tamanhos que têm?`;
      window.open(wa(msg), '_blank', 'noopener');
    });
    pintar();
  });

  /* contagem regressiva simples (fim do dia) */
  $$('[data-ate-meia-noite]').forEach((el) => {
    const tick = () => {
      const agora = new Date(); const fim = new Date(agora); fim.setHours(23, 59, 59, 999);
      const s = Math.max(0, Math.floor((fim - agora) / 1000));
      const h = String(Math.floor(s / 3600)).padStart(2, '0');
      const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
      const ss = String(s % 60).padStart(2, '0');
      el.textContent = `${h}:${m}:${ss}`;
    };
    tick(); setInterval(tick, 1000);
  });
}
