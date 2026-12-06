/* Pet Shop Copacabana — home, catálogo e página de produto (demo feita à mão).
   Sacola e pedido no WhatsApp: ../../assets/vitrine/vitrine.js (WhatsApp 5511913221587). */
import { $, $$, esc, brl, img, bindWa, toast, wa, criarSacola } from '../../assets/vitrine/vitrine.js';
import { LOJA, PETS, CATS, FASES, PORTES, AVALIACOES } from './dados.js';
import { PRODUTOS } from './produtos.js';

const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
const catNome = Object.fromEntries(CATS.map((c) => [c.id, c.nome]));
const petNome = Object.fromEntries(PETS.map((c) => [c.id, c.nome]));
const COR = { Premier: '#1D3F8F', 'Royal Canin': '#C8102E', Golden: '#D9631A', 'Guabi Natural': '#5E8C17', 'N&D': '#A3131B', Biofresh: '#2E7D4F', GranPlus: '#5B2A86', Whiskas: '#6B2C91', Pedigree: '#B07800', Dreamies: '#C4161C', Pipicat: '#1E5BA8', 'Viva Verde': '#4C8C2B', NexGard: '#5B3E96', Bravecto: '#E35205', Frontline: '#00843D', Simparic: '#00539B', Kong: '#C8102E', 'Zee.Dog': '#111111', Churu: '#D4006F', Keldog: '#D52B1E', Seresto: '#006FB4', Tetra: '#D2232A', Alcon: '#00529B', Megazoo: '#D1006F', Nutrópica: '#2F6B3B', Flexi: '#D7262D', Drontal: '#00965E', Revolution: '#7A3E9D' };
const VITRINE_MARCAS = ['Premier', 'Royal Canin', 'Golden', 'Guabi Natural', 'N&D', 'Biofresh', 'GranPlus', 'Pipicat', 'Viva Verde', 'Whiskas', 'Pedigree', 'Dreamies', 'NexGard', 'Bravecto', 'Simparic', 'Frontline', 'Kong', 'Zee.Dog', 'Churu', 'Tetra'];

const r90 = (n) => Math.floor(n) + 0.9;
const de = (p, v) => (p.off ? r90(v.p / (1 - p.off)) : 0);
const pix = (n) => n * (1 - LOJA.pix);
const ICON_PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';

const sacola = criarSacola({
  chave: 'psc-sacola-v1', loja: 'loja', atendente: 'Pet Shop Copacabana', pixDesc: LOJA.pix,
  retiradaTxt: 'Retirar na loja', entregaTxt: 'Entrega em casa', bairroPlaceholder: 'Ex.: Copacabana, Leme, Ipanema',
  extraLabel: 'Cupom', extraPlaceholder: 'PRIMEIRA10 (se tiver)',
  rodapeMsg: 'Pode confirmar se tem tudo e o valor da entrega?',
  vazio: 'Sua sacola está vazia. Escolha a ração, o petisco ou o antipulgas do seu pet e ele aparece aqui.',
  nota: 'O pedido fecha no WhatsApp com a loja. O site não cobra nada.',
});

function addSacola(p, v, qtd = 1, prog = 0, quieto = false) {
  const preco = prog ? +(v.p * (1 - LOJA.programada)).toFixed(2) : v.p;
  sacola.add({ id: p.id, nome: p.nome, var: prog ? `${v.r} · programada a cada ${prog} dias (-10%)` : v.r, preco, foto: p.fotos[0] }, qtd);
  if (!quieto) toast(`${p.marca} ${v.r} na sacola`);
}

function tags(p) {
  const t = [];
  if (p.off) t.push(`<span class="tg">-${Math.round(p.off * 100)}%</span>`);
  if (p.novo) t.push('<span class="tg novo">Novidade</span>');
  if (p.top && p.top <= 3 && !p.off) t.push('<span class="tg top">Mais vendido</span>');
  return t.length ? `<div class="pc-tags">${t.join('')}</div>` : '';
}

function card(p, { rank = 0 } = {}) {
  const v = p.vars[0];
  const d = de(p, v);
  const mult = p.vars.length > 1;
  return `<article class="pc">
    ${rank ? `<span class="rank" aria-hidden="true">${rank}</span>` : ''}
    <a class="pc-f" href="produto.html?id=${p.id}" tabindex="-1" aria-hidden="true">${tags(p)}${img(p.fotos[0], '', '(min-width:900px) 240px, 46vw')}</a>
    <div class="pc-b">
      <span class="pc-m">${esc(p.marca)}</span>
      <h3><a href="produto.html?id=${p.id}">${esc(p.nome)}</a></h3>
      <span class="pc-v">${mult ? `${p.vars.length} tamanhos · ${esc(p.vars[0].r)} a ${esc(p.vars[p.vars.length - 1].r)}` : esc(v.r)}</span>
      <div class="pr">${d ? `<s>${brl(d)}</s>` : ''}${mult ? '<small class="apd">a partir de</small>' : ''}<b>${brl(v.p)}</b><span class="pix">${brl(pix(v.p))} no Pix</span><span class="parc">ou ${LOJA.parcelas}x de ${brl(v.p / LOJA.parcelas)}</span></div>
      <button type="button" class="add" data-add="${p.id}">${ICON_PLUS}Adicionar</button>
    </div>
  </article>`;
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-add]');
  if (!a) return;
  const p = mapa[a.dataset.add];
  addSacola(p, p.vars[0]);
  a.classList.add('ok'); a.innerHTML = '✓ Na sacola';
  setTimeout(() => { a.classList.remove('ok'); a.innerHTML = `${ICON_PLUS}Adicionar`; }, 1500);
});

const pagina = document.body.dataset.page;
if (pagina === 'home') home();
if (pagina === 'produto') produto();
bindWa();

/* ---------------- HOME ---------------- */
function home() {
  /* hero */
  const tr = $('#hero-track'), slides = $$('.slide', tr), dots = $('#hero-dots');
  dots.innerHTML = slides.map((_, i) => `<button type="button" role="tab" aria-label="Destaque ${i + 1}" aria-selected="${i === 0}"></button>`).join('');
  const irPara = (i) => tr.scrollTo({ left: i * tr.clientWidth, behavior: 'smooth' });
  $$('button', dots).forEach((b, i) => b.addEventListener('click', () => { irPara(i); parar(); }));
  let atual = 0;
  tr.addEventListener('scroll', () => {
    const i = Math.round(tr.scrollLeft / tr.clientWidth);
    if (i !== atual) { atual = i; $$('button', dots).forEach((b, k) => b.setAttribute('aria-selected', String(k === i))); }
  }, { passive: true });
  let auto = matchMedia('(prefers-reduced-motion: reduce)').matches ? null : setInterval(() => irPara((atual + 1) % slides.length), 6000);
  const parar = () => { clearInterval(auto); auto = null; };
  tr.addEventListener('pointerdown', parar, { once: true });

  /* pets */
  $('#pets').innerHTML = PETS.map((p) => `<a class="pet" href="index.html?pet=${p.id}#catalogo" data-filtro="pet:${p.id}"><span class="pet-f">${img(p.foto, '', '128px', 'decoding="async"')}</span>${esc(p.nome)}</a>`).join('');

  /* timer até domingo 23:59 */
  const fim = new Date(); fim.setDate(fim.getDate() + ((7 - fim.getDay()) % 7)); fim.setHours(23, 59, 59, 0);
  const tick = () => {
    let s = Math.max(0, Math.floor((fim - new Date()) / 1000));
    const d = Math.floor(s / 86400); s %= 86400;
    const h = Math.floor(s / 3600); s %= 3600;
    const m = Math.floor(s / 60);
    const z = (n) => String(n).padStart(2, '0');
    $('#timer').innerHTML = `<span>${d}<small>dias</small></span><span>${z(h)}<small>horas</small></span><span>${z(m)}<small>min</small></span>`;
  };
  tick(); setInterval(tick, 30000);

  $('#rail-ofertas').innerHTML = PRODUTOS.filter((p) => p.off).sort((a, b) => b.off - a.off).map((p) => card(p)).join('');

  /* rações */
  let rpet = 'cao', rfase = '', rporte = '';
  const pintarRacoes = () => {
    $$('[data-rpet]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.rpet === rpet)));
    $('#r-fase').innerHTML = [['', 'Todas as fases'], ...Object.entries(FASES)].map(([k, n]) => `<button type="button" class="chip" data-rfase="${k}" aria-pressed="${k === rfase}">${n}</button>`).join('');
    $('#r-porte').hidden = rpet !== 'cao';
    $('#r-porte').innerHTML = [['', 'Todos os portes'], ...Object.entries(PORTES)].map(([k, n]) => `<button type="button" class="chip" data-rporte="${k}" aria-pressed="${k === rporte}">${n}</button>`).join('');
    const l = PRODUTOS.filter((p) => p.cat === 'racoes' && p.pet === rpet && (!rfase || p.fase === rfase) && (rpet !== 'cao' || !rporte || p.porte === rporte));
    $('#rail-racoes').innerHTML = l.length ? l.map((p) => card(p)).join('') : '<p class="vazio-r" style="padding:20px;color:var(--ink2)">Nenhuma ração nesta combinação. Tente outra fase ou porte.</p>';
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-rpet],[data-rfase],[data-rporte]');
    if (!b) return;
    if (b.dataset.rpet) { rpet = b.dataset.rpet; rporte = ''; }
    if ('rfase' in b.dataset) rfase = b.dataset.rfase;
    if ('rporte' in b.dataset) rporte = b.dataset.rporte;
    pintarRacoes();
  });
  pintarRacoes();

  /* departamentos */
  $('#deps').innerHTML = CATS.map((c) => {
    const n = PRODUTOS.filter((p) => p.cat === c.id).length;
    return `<a class="dep" href="index.html?cat=${c.id}#catalogo" data-filtro="cat:${c.id}"><b>${esc(c.nome)}</b><small>${n} produtos</small>${img(c.foto, '', '(min-width:900px) 200px, 30vw')}</a>`;
  }).join('') + `<a class="dep servico" href="#banho"><b>Banho e tosa</b><small>agende pelo WhatsApp</small>${img('img/hero-banho', '', '200px')}</a>`;

  $('#rail-farmacia').innerHTML = PRODUTOS.filter((p) => p.cat === 'farmacia').map((p) => card(p)).join('');
  const tab = (attr, rail) => {
    const pintar = (c) => {
      $$(`[data-${attr}]`).forEach((b) => b.setAttribute('aria-selected', String(b.dataset[attr] === c)));
      $(rail).innerHTML = PRODUTOS.filter((p) => p.cat === c).map((p) => card(p)).join('');
      $(rail).scrollLeft = 0;
    };
    $$(`[data-${attr}]`).forEach((b) => b.addEventListener('click', () => pintar(b.dataset[attr])));
    pintar($(`[data-${attr}]`).dataset[attr]);
  };
  tab('tab2', '#rail-tab2');
  tab('tab3', '#rail-tab3');

  /* marcas */
  const chips = VITRINE_MARCAS.map((m) => {
    const n = PRODUTOS.filter((p) => p.marca === m).length;
    return `<a class="mc" style="--mc:${COR[m] || '#333'}" href="index.html?marca=${encodeURIComponent(m)}#catalogo" data-filtro="marca:${esc(m)}"><span>${esc(m)}<small>${n} ${n === 1 ? 'produto' : 'produtos'}</small></span></a>`;
  }).join('');
  $('#marcas').innerHTML = chips + chips.replace(/<a /g, '<a aria-hidden="true" tabindex="-1" ');

  /* compra programada */
  let freq = 30;
  const pintarPg = () => {
    $('#pg-lista').innerHTML = ['rc-mini-adult', 'golden-gato-castrado', 'pipicat-classic', 'simparic'].map((id) => {
      const p = mapa[id], v = p.vars[Math.min(1, p.vars.length - 1)];
      return `<a class="pgi" href="produto.html?id=${id}&prog=${freq}">${img(p.fotos[0], '', '64px')}<span><b>${esc(p.nome)}</b><small>${esc(v.r)} · a cada ${freq} dias</small></span><span class="pp"><s>${brl(v.p)}</s><strong>${brl(v.p * (1 - LOJA.programada))}</strong><em>com 10% off</em></span></a>`;
    }).join('');
  };
  $$('[data-freq]').forEach((b) => b.addEventListener('click', () => {
    freq = +b.dataset.freq; $$('[data-freq]').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); pintarPg();
  }));
  pintarPg();

  $('#rail-top').innerHTML = PRODUTOS.filter((p) => p.top).sort((a, b) => a.top - b.top).map((p) => card(p, { rank: p.top })).join('');

  servicos();

  $('#cp-copiar').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(LOJA.cupom); } catch (_) { /* sem permissão */ }
    sacola.set({ extra: LOJA.cupom });
    toast(`Cupom ${LOJA.cupom} copiado e aplicado na sacola`);
  });

  $('#avs').innerHTML = AVALIACOES.map((a) => `<article class="av"><span class="trocar">TROCAR</span><div class="st" aria-label="5 estrelas">★★★★★</div><p>“${esc(a.txt)}”</p><footer><i>${esc(a.pet.split(' ').pop()[0])}</i><span><b>${esc(a.nome)}</b> · ${esc(a.pet)}</span></footer></article>`).join('');

  catalogo();
}

function servicos() {
  const dias = [];
  const sem = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  for (let i = 0; i < 8; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    dias.push({ rot: i === 0 ? 'hoje' : i === 1 ? 'amanhã' : sem[d.getDay()], num: d.getDate(), txt: `${i === 0 ? 'hoje' : i === 1 ? 'amanhã' : sem[d.getDay()]} (${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')})` });
  }
  $$('[data-dias]').forEach((el) => {
    el.innerHTML = dias.map((d, i) => `<button type="button" aria-pressed="${i === 1}" data-v="${d.txt}"><small>${d.rot}</small><b>${d.num}</b></button>`).join('');
  });
  const val = (form, nome) => { const b = $(`[data-name="${nome}"] [aria-pressed="true"]`, form); return b ? (b.dataset.v || b.textContent.trim()) : ''; };
  const atualizar = () => {
    const fb = $('#f-banho'), fv = $('#f-vet');
    const pet = $('[name="pet"]', fb).value.trim();
    $('#ag-banho').href = wa(`Oi! Quero agendar banho e tosa pelo site.\nPet: ${pet || '(nome do pet)'}\nPorte: ${val(fb, 'porte')}\nServiço: ${val(fb, 'servico')}\nDia: ${val(fb, 'dia')}, ${val(fb, 'periodo').toLowerCase()}\nTem horário?`);
    const obs = $('[name="obs"]', fv).value.trim();
    $('#ag-vet').href = wa(`Oi! Quero marcar na clínica veterinária pelo site.\nAtendimento: ${val(fv, 'tipo')}\nPet: ${val(fv, 'especie')}\nDia: ${val(fv, 'dia')}${obs ? `\nObservação: ${obs}` : ''}\nQuais horários vocês têm?`);
  };
  $$('.ag .opts').forEach((g) => g.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    $$('button', g).forEach((x) => x.setAttribute('aria-pressed', String(x === b))); atualizar();
  }));
  $$('.ag input').forEach((i) => i.addEventListener('input', atualizar));
  atualizar();
}

/* ---------------- CATÁLOGO ---------------- */
function catalogo() {
  const st = { pet: '', cat: '', marca: '', q: '', ordem: 'rel' };
  const PASSO = 12; let lim = PASSO;
  const lerUrl = () => {
    const u = new URLSearchParams(location.search);
    st.pet = u.get('pet') || ''; st.cat = u.get('cat') || ''; st.marca = u.get('marca') || ''; st.q = u.get('q') || '';
    $('#q').value = st.q;
  };
  const gravarUrl = () => {
    const u = new URLSearchParams();
    ['pet', 'cat', 'marca', 'q'].forEach((k) => st[k] && u.set(k, st[k]));
    history.replaceState(null, '', `${location.pathname}${u.toString() ? `?${u}` : ''}${location.hash}`);
  };
  const marcas = [...new Set(PRODUTOS.map((p) => p.marca))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const passa = (p, ign) => (ign === 'pet' || !st.pet || p.pet === st.pet)
    && (ign === 'cat' || !st.cat || p.cat === st.cat)
    && (ign === 'marca' || !st.marca || p.marca === st.marca)
    && (!st.q || norm(`${p.nome} ${p.marca} ${catNome[p.cat]} ${petNome[p.pet]}`).includes(norm(st.q)));
  const grupo = (k, itens) => itens.map(([id, nome]) => {
    const n = PRODUTOS.filter((p) => passa(p, k) && p[k] === id).length;
    if (k === 'marca' && !n && st.marca !== id) return '';
    return `<button type="button" class="chip" data-f="${k}" data-v="${esc(id)}" aria-pressed="${st[k] === id}" ${n ? '' : 'disabled style="opacity:.4"'}>${esc(nome)} <small style="opacity:.6">${n}</small></button>`;
  }).join('');
  const pintar = (manter) => {
    if (manter !== true) lim = PASSO;
    $('#fl-pet').innerHTML = grupo('pet', PETS.map((p) => [p.id, p.nome]));
    $('#fl-cat').innerHTML = grupo('cat', CATS.map((c) => [c.id, c.curto]));
    $('#fl-marca').innerHTML = grupo('marca', marcas.map((m) => [m, m]));
    let l = PRODUTOS.filter((p) => passa(p));
    const pr = (p) => p.vars[0].p;
    if (st.ordem === 'menor') l.sort((a, b) => pr(a) - pr(b));
    if (st.ordem === 'maior') l.sort((a, b) => pr(b) - pr(a));
    if (st.ordem === 'off') l.sort((a, b) => (b.off || 0) - (a.off || 0));
    if (st.ordem === 'az') l.sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    if (st.ordem === 'rel') l.sort((a, b) => (a.top || 99) - (b.top || 99));
    $('#grid').innerHTML = l.length ? l.slice(0, lim).map((p) => card(p)).join('') + (l.length > lim ? `<button type="button" class="btn btn-linha mais" id="mais" style="grid-column:1/-1">Ver mais produtos (${l.length - lim})</button>` : '')
      : `<div class="vazio">Não achamos “${esc(st.q || 'esse filtro')}” por aqui. <a data-wa="Oi! Procuro ${esc(st.q || 'um produto')}. Vocês têm na loja?">Pergunte no WhatsApp</a> que a gente confere no estoque.</div>`;
    bindWa($('#grid'));
    $('#ct-n').textContent = `${l.length} ${l.length === 1 ? 'produto' : 'produtos'}`;
    const at = [];
    if (st.pet) at.push(['pet', petNome[st.pet]]);
    if (st.cat) at.push(['cat', catNome[st.cat]]);
    if (st.marca) at.push(['marca', st.marca]);
    if (st.q) at.push(['q', `“${st.q}”`]);
    $('#ativos').innerHTML = at.map(([k, n]) => `<button type="button" data-tirar="${k}">${esc(n)} ✕</button>`).join('');
    $('#fl-n').textContent = at.length || '';
    $('#fl-ver').textContent = `Ver ${l.length} produtos`;
    gravarUrl();
  };
  const bg = document.createElement('div'); bg.className = 'fl-bg'; document.body.appendChild(bg);
  const abrir = (on) => { $('#filtros').classList.toggle('on', on); bg.classList.toggle('on', on); document.documentElement.style.overflow = on ? 'hidden' : ''; };
  $('#fl-abrir').addEventListener('click', () => abrir(true));
  $('#fl-fechar').addEventListener('click', () => abrir(false));
  $('#fl-ver').addEventListener('click', () => { abrir(false); $('#catalogo').scrollIntoView({ behavior: 'smooth' }); });
  bg.addEventListener('click', () => abrir(false));
  $('#fl-limpar').addEventListener('click', () => { st.pet = st.cat = st.marca = st.q = ''; $('#q').value = ''; pintar(); });
  $('#filtros').addEventListener('click', (e) => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    st[b.dataset.f] = st[b.dataset.f] === b.dataset.v ? '' : b.dataset.v; pintar();
  });
  $('#ativos').addEventListener('click', (e) => { const b = e.target.closest('[data-tirar]'); if (!b) return; st[b.dataset.tirar] = ''; if (b.dataset.tirar === 'q') $('#q').value = ''; pintar(); });
  $('#grid').addEventListener('click', (e) => { if (e.target.closest('#mais')) { lim += PASSO; pintar(true); } });
  $('#ordem').addEventListener('change', (e) => { st.ordem = e.target.value; pintar(); });
  $('#f-busca').addEventListener('submit', (e) => {
    e.preventDefault(); st.q = $('#q').value.trim(); st.pet = st.cat = st.marca = ''; pintar();
    $('#q').blur(); $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  });
  $('#q').addEventListener('search', () => { if (!$('#q').value) { st.q = ''; pintar(); } });
  /* links internos que filtram (nav, pets, departamentos, marcas) sem recarregar */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href*="#catalogo"]');
    if (!a || e.metaKey || e.ctrlKey) return;
    const u = new URL(a.href, location.href);
    if (u.pathname !== location.pathname) return;
    e.preventDefault();
    st.pet = u.searchParams.get('pet') || ''; st.cat = u.searchParams.get('cat') || ''; st.marca = u.searchParams.get('marca') || ''; st.q = ''; $('#q').value = '';
    pintar(); $('#catalogo').scrollIntoView({ behavior: 'smooth' });
  });
  lerUrl(); pintar();
  if (location.hash === '#catalogo') setTimeout(() => $('#catalogo').scrollIntoView(), 60);
}

/* ---------------- PRODUTO ---------------- */
function produto() {
  const u = new URLSearchParams(location.search);
  const p = mapa[u.get('id')];
  if (!p) {
    $('#pdp').innerHTML = `<div class="vazio" style="background:#fff;border-radius:18px;padding:30px;text-align:center">Produto não encontrado. <a href="index.html#catalogo" style="font-weight:800;color:var(--mar)">Ver todos os produtos</a></div>`;
    return;
  }
  document.title = `${p.nome} · Pet Shop Copacabana`;
  let vi = 0, qtd = 1, prog = +(u.get('prog') || 0) || 0;
  if (prog && !p.rec) prog = 0;
  $('#migalha').innerHTML = `<a href="index.html">Início</a><span>›</span><a href="index.html?pet=${p.pet}#catalogo">${esc(petNome[p.pet])}</a><span>›</span><a href="index.html?pet=${p.pet}&cat=${p.cat}#catalogo">${esc(catNome[p.cat])}</a>`;
  const ent = `<div class="entrega">
      <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg><span><b>Entrega rápida em Copacabana</b> · frete grátis acima de ${brl(LOJA.freteGratisAcima)}</span></div>
      <div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10l1.5-5h13L20 10M4 10v10h16V10M4 10h16M9 20v-5h6v5"/></svg><span><b>Retire na loja</b> · separado para você, sem custo</span></div>
    </div>`;
  $('#pdp').innerHTML = `
    <div class="gal">${tags(p)}
      <div class="gal-tr" id="gal-tr">${p.fotos.map((f, i) => `<figure>${img(f, i ? `${p.nome}, foto ${i + 1}` : p.nome, '(min-width:900px) 560px, 100vw', i ? 'loading="lazy" decoding="async"' : 'fetchpriority="high"')}</figure>`).join('')}</div>
      ${p.fotos.length > 1 ? `<div class="gal-th">${p.fotos.map((f, i) => `<button type="button" data-g="${i}" aria-label="Ver foto ${i + 1}" aria-current="${i === 0}"><img src="${f}-800.webp" alt="" width="58" height="58" loading="lazy"></button>`).join('')}</div>` : ''}
    </div>
    <div class="info">
      <a class="marca" href="index.html?marca=${encodeURIComponent(p.marca)}#catalogo">${esc(p.marca)}</a>
      <h1>${esc(p.nome)}</h1>
      <p class="ids">${esc(petNome[p.pet])} · ${esc(catNome[p.cat])}${p.fase ? ` · ${FASES[p.fase]}` : ''}${p.porte ? ` · ${PORTES[p.porte]}` : ''}</p>
      <div class="vars" id="vars"></div>
      <div class="preco-box" id="preco"></div>
      ${p.rec ? `<div class="tipo-compra"><h2>Como você quer comprar</h2>
        <label class="tc"><input type="radio" name="tc" value="0" ${prog ? '' : 'checked'}><span><b>Compra única</b><small>Só desta vez</small></span></label>
        <label class="tc"><input type="radio" name="tc" value="1" ${prog ? 'checked' : ''}><span><b>Compra programada <span class="eco">10% off</span></b><small>A loja separa e avisa no WhatsApp. Cancele quando quiser.</small>
          <select id="freq" aria-label="Frequência">${[15, 30, 45, 60].map((f) => `<option value="${f}" ${f === (prog || 30) ? 'selected' : ''}>A cada ${f} dias</option>`).join('')}</select></span></label>
      </div>` : ''}
      <div class="compra"><div class="qtd"><button type="button" data-q="-1" aria-label="Diminuir">−</button><span id="qtd">1</span><button type="button" data-q="1" aria-label="Aumentar">+</button></div><button type="button" class="btn btn-coral" id="add-main">Adicionar à sacola</button></div>
      <a class="btn btn-perg" id="perg" target="_blank" rel="noopener">Tirar dúvida no WhatsApp</a>
      ${ent}
    </div>`;
  const det = document.createElement('div'); det.className = 'det';
  det.innerHTML = `<details open><summary>Descrição</summary><div class="txt">${p.desc.map((t) => `<p>${esc(t)}</p>`).join('')}</div></details>
    <details ${matchMedia('(min-width:900px)').matches ? 'open' : ''}><summary>Especificações</summary><div class="txt"><table>${p.specs.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}<tr><td>Opções</td><td>${esc(p.vars.map((v) => v.r).join(' · '))}</td></tr></table></div></details>`;
  $('#pdp').after(det);

  const pintar = () => {
    const v = p.vars[vi];
    const d = de(p, v);
    const progOn = p.rec && $('input[name="tc"]:checked')?.value === '1';
    const final = progOn ? v.p * (1 - LOJA.programada) : v.p;
    $('#vars').innerHTML = `<h2>${p.vars.length > 1 ? 'Escolha o tamanho' : 'Tamanho'}: <b>${esc(v.r)}</b></h2><div class="vars-g">${p.vars.map((x, i) => `<button type="button" data-vi="${i}" aria-pressed="${i === vi}"><b>${esc(x.r)}</b><small>${brl(x.p)}</small></button>`).join('')}</div>`;
    $('#preco').innerHTML = `${d && !progOn ? `<s>${brl(d)}</s><span class="off">-${Math.round(p.off * 100)}%</span>` : ''}${progOn ? `<s>${brl(v.p)}</s><span class="off" style="background:var(--ok)">programada -10%</span>` : ''}
      <span class="por">${brl(final)}</span>
      <span class="pix"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 3l3 3-3 3-3-3zM6 9l3 3-3 3-3-3zM18 9l3 3-3 3-3-3zM12 15l3 3-3 3-3-3z"/></svg>${brl(pix(final))} no Pix (5% off)</span>
      <div class="parc">ou ${LOJA.parcelas}x de ${brl(final / LOJA.parcelas)} sem juros</div>`;
    $('#qtd').textContent = qtd;
    $('#perg').href = wa(`Oi! Vi no site o produto ${p.nome} (${v.r}). Tem disponível?`);
    $('#pdp-bar').innerHTML = `<div><small>${esc(p.marca)} · ${esc(v.r)}</small><b>${brl(final)}</b></div><button type="button" class="btn btn-coral" id="add-bar">Adicionar</button>`;
    $('#add-bar').addEventListener('click', comprar);
  };
  const comprar = () => {
    const progOn = p.rec && $('input[name="tc"]:checked')?.value === '1';
    addSacola(p, p.vars[vi], qtd, progOn ? +$('#freq').value : 0, true);
    sacola.abrir(true);
  };
  $('#pdp').addEventListener('click', (e) => {
    const b = e.target.closest('[data-vi]'); if (b) { vi = +b.dataset.vi; pintar(); }
    const q = e.target.closest('[data-q]'); if (q) { qtd = Math.max(1, qtd + +q.dataset.q); pintar(); }
    const g = e.target.closest('[data-g]'); if (g) { const t = $('#gal-tr'); t.scrollTo({ left: +g.dataset.g * t.clientWidth, behavior: 'smooth' }); }
  });
  $('#pdp').addEventListener('change', (e) => { if (e.target.name === 'tc' || e.target.id === 'freq') { if (e.target.id === 'freq') $('input[name="tc"][value="1"]').checked = true; pintar(); } });
  $('#add-main').addEventListener('click', comprar);
  const gt = $('#gal-tr');
  gt.addEventListener('scroll', () => { const i = Math.round(gt.scrollLeft / gt.clientWidth); $$('[data-g]').forEach((b) => b.setAttribute('aria-current', String(+b.dataset.g === i))); }, { passive: true });
  pintar();
  new IntersectionObserver(([en]) => { const on = !en.isIntersecting && en.boundingClientRect.top < 0; $('#pdp-bar').classList.toggle('on', on); $('#pdp-bar').setAttribute('aria-hidden', String(!on)); }).observe($('#add-main'));

  const rel = PRODUTOS.filter((x) => x.id !== p.id && x.cat === p.cat && x.pet === p.pet);
  const mesmaCat = PRODUTOS.filter((x) => x.id !== p.id && x.cat === p.cat && x.pet !== p.pet);
  $('#rail-rel').innerHTML = [...rel, ...mesmaCat].slice(0, 10).map((x) => card(x)).join('');
  const comp = p.cat === 'racoes' ? ['petiscos', 'higiene', 'farmacia', 'brinquedos'] : ['racoes', 'petiscos'];
  $('#rail-junto').innerHTML = PRODUTOS.filter((x) => x.id !== p.id && x.pet === p.pet && comp.includes(x.cat)).sort((a, b) => (a.top || 99) - (b.top || 99)).slice(0, 10).map((x) => card(x)).join('')
    || PRODUTOS.filter((x) => x.top).slice(0, 8).map((x) => card(x)).join('');
}
