import { $, $$, esc, brl, img, bindWa, toast, wa, criarSacola } from '../../assets/vitrine/vitrine.js';
import { VEICULOS, CATS, PRODUTOS, KIT_REVISAO } from './dados.js';

const PIX = 0.05;
const GKEY = 'rota-garagem';
const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
let garagem = null;
try { garagem = JSON.parse(localStorage.getItem(GKEY) || 'null'); } catch (_) { garagem = null; }
let filtroCat = 'todas';
let termo = '';

const sacola = criarSacola({
  chave: 'rota-sacola', loja: 'Rota Autopeças', atendente: 'Rota', pixDesc: PIX,
  retiradaTxt: 'Retirar no balcão (30 min)', entregaTxt: 'Motoboy (até 2h)', bairroPlaceholder: 'Ex.: Vila Yara, Osasco',
  extraLabel: 'Carro', extraValor: () => (garagem ? garagem.nome : ''),
  rodapeMsg: 'Pode conferir se as peças servem no meu carro e se tem tudo em estoque?',
  vazio: 'Sua sacola está vazia. Escolha o carro e as peças que ele precisa.',
  nota: 'O vendedor confere a aplicação antes de separar. O pedido fecha no WhatsApp.',
});

const serve = (p) => (garagem ? p.aplic.includes('*') || p.aplic.includes(garagem.k) : null);
const compatHTML = (p) => {
  const s = serve(p);
  if (s === null) return `<span class="compat">Escolha o carro para conferir</span>`;
  if (p.aplic.includes('*')) return `<span class="compat ok">✓ Serve no ${esc(garagem.modelo)} · confira a medida</span>`;
  return s ? `<span class="compat ok">✓ Serve no seu ${esc(garagem.modelo)}</span>` : `<span class="compat no">Não é para o ${esc(garagem.modelo)}</span>`;
};
const precoHTML = (p) => `<div class="preco">${p.de ? `<s>${brl(p.de)}</s>` : ''}<b>${brl(p.preco)}</b>${p.un ? `<small style="display:inline;margin-left:4px">/ ${p.un}</small>` : ''}<small><b>${brl(p.preco * (1 - PIX))}</b> no Pix · ou 3x de ${brl(p.preco / 3)}</small></div>`;
const addBtn = (p) => `<button type="button" class="add" data-add="${p.id}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>Adicionar</button>`;

function cardOferta(p) {
  const off = p.de ? Math.round((1 - p.preco / p.de) * 100) : 0;
  return `<article class="pc">
    <div class="pc-f">${img(p.foto, p.nome, '(min-width:1000px) 290px, 72vw')}${off ? `<span class="pc-off">-${off}%</span>` : ''}</div>
    <div class="pc-b"><span class="ref">Cód. ${p.ref} · garantia ${p.garantia}</span><h3>${esc(p.nome)}</h3>${compatHTML(p)}${precoHTML(p)}${addBtn(p)}</div>
  </article>`;
}
function itemLista(p) {
  return `<article class="li">
    ${img(p.foto, p.nome, '104px')}
    <div><span class="ref">Cód. ${p.ref}</span><h3>${esc(p.nome)}</h3><p class="apl"><b>Aplicação:</b> ${esc(p.aplicTxt)}</p>${compatHTML(p)}</div>
    <div class="li-pe">${precoHTML(p)}${addBtn(p)}</div>
  </article>`;
}

function pintarOfertas() { $('#rail-ofertas').innerHTML = PRODUTOS.filter((p) => p.oferta).map(cardOferta).join(''); }
function pintarCats() {
  $('#cats').innerHTML = CATS.map((c) => {
    const n = PRODUTOS.filter((p) => p.cat === c.id).length;
    return `<button type="button" class="cat" data-cat="${c.id}">${img(c.foto, '', '(min-width:760px) 25vw, 50vw')}<span>${esc(c.nome)}<small>${n} ${n === 1 ? 'peça' : 'peças'}</small></span></button>`;
  }).join('');
  $('#filtros').innerHTML = [`<button type="button" class="chip" data-f="todas" aria-pressed="true">Todas</button>`, ...CATS.map((c) => `<button type="button" class="chip" data-f="${c.id}" aria-pressed="false">${esc(c.nome)}</button>`)].join('');
}
function pintarLista() {
  const soServe = garagem && $('#tg-serve').checked;
  const t = termo.toLowerCase();
  const lista = PRODUTOS.filter((p) => (filtroCat === 'todas' || p.cat === filtroCat)
    && (!soServe || serve(p))
    && (!t || `${p.nome} ${p.ref} ${p.aplicTxt} ${p.cat}`.toLowerCase().includes(t)));
  $$('#filtros .chip').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.f === filtroCat)));
  $('#lista').innerHTML = lista.length ? lista.map(itemLista).join('')
    : `<div class="vazio">Nada encontrado${garagem && soServe ? ` para o ${esc(garagem.modelo)}` : ''}. <a data-wa="Oi, Rota! Procuro ${esc(termo || 'uma peça')}${garagem ? ` para ${esc(garagem.nome)}` : ''}. Vocês têm?" style="font-weight:800">Pergunte no WhatsApp</a>.</div>`;
  bindWa($('#lista'));
}
function pintarGaragem() {
  const bar = $('#garagem-bar');
  bar.hidden = !garagem;
  $('#tg-wrap').hidden = !garagem;
  if (garagem) { $('#garagem-nome').textContent = garagem.nome; $('#tg-carro').textContent = garagem.modelo; $('#of-sub').textContent = `Conferido para o seu ${garagem.nome}.`; }
  pintarOfertas(); pintarLista();
}

/* seletor em cascata */
const sM = $('#s-marca'), sMo = $('#s-modelo'), sA = $('#s-ano'), sMt = $('#s-motor'), bVer = $('#b-ver');
sM.innerHTML += Object.keys(VEICULOS).map((m) => `<option>${m}</option>`).join('');
const reset = (el, txt) => { el.innerHTML = `<option value="">${txt}</option>`; el.disabled = true; };
sM.addEventListener('change', () => {
  reset(sMo, 'Escolha o modelo'); reset(sA, 'Ano'); reset(sMt, 'Motor'); bVer.disabled = true;
  if (!sM.value) return;
  sMo.innerHTML += Object.keys(VEICULOS[sM.value]).map((m) => `<option>${m}</option>`).join(''); sMo.disabled = false;
});
sMo.addEventListener('change', () => {
  reset(sA, 'Ano'); reset(sMt, 'Motor'); bVer.disabled = true;
  const v = VEICULOS[sM.value]?.[sMo.value]; if (!v) return;
  for (let a = v.anos[1]; a >= v.anos[0]; a--) sA.innerHTML += `<option>${a}</option>`;
  sMt.innerHTML += v.motores.map((m) => `<option>${m}</option>`).join('');
  sA.disabled = false; sMt.disabled = false;
});
const pronto = () => { bVer.disabled = !(sA.value && sMt.value); };
sA.addEventListener('change', pronto); sMt.addEventListener('change', pronto);
bVer.addEventListener('click', () => {
  const v = VEICULOS[sM.value][sMo.value];
  garagem = { marca: sM.value, modelo: sMo.value, ano: sA.value, motor: sMt.value, k: v.k, nome: `${sMo.value} ${sMt.value} ${sA.value}` };
  try { localStorage.setItem(GKEY, JSON.stringify(garagem)); } catch (_) { /* ok */ }
  $('#tg-serve').checked = true;
  pintarGaragem();
  sacola.set({});
  toast(`${garagem.nome} salvo na sua garagem`);
  $('#ofertas').scrollIntoView({ behavior: 'smooth' });
});
$('#garagem-trocar').addEventListener('click', () => { $('#seletor').scrollIntoView({ behavior: 'smooth', block: 'center' }); $('#t-carro').click(); setTimeout(() => sM.focus(), 400); });
$('#tg-serve').addEventListener('change', pintarLista);

/* abas carro / placa */
$$('.sel-tabs button').forEach((b) => b.addEventListener('click', () => {
  $$('.sel-tabs button').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
  $('#tab-carro').hidden = b.id !== 't-carro'; $('#tab-placa').hidden = b.id !== 't-placa';
}));
const placa = $('#placa'), bPlaca = $('#b-placa');
const msgPlaca = () => wa(`Oi, Rota! A placa do meu carro é ${placa.value.toUpperCase() || '(placa)'}. Quero saber quais peças servem nele. Preciso de: `);
placa.addEventListener('input', () => { placa.value = placa.value.toUpperCase().replace(/[^A-Z0-9-]/g, ''); bPlaca.href = msgPlaca(); });
bPlaca.href = msgPlaca(); bPlaca.target = '_blank'; bPlaca.rel = 'noopener';
bPlaca.addEventListener('click', (e) => {
  const ok = /^[A-Z]{3}-?\d[A-Z0-9]\d{2}$/.test(placa.value.toUpperCase());
  if (!ok) { e.preventDefault(); toast('Confere a placa: 3 letras e 4 caracteres, ex.: ABC1D23'); placa.focus(); }
});

/* categorias e filtros */
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-cat],[data-cat-link]');
  if (c) { filtroCat = c.dataset.cat || c.dataset.catLink; pintarLista(); if (c.dataset.cat) $('#catalogo').scrollIntoView({ behavior: 'smooth' }); }
  const f = e.target.closest('[data-f]');
  if (f) { filtroCat = f.dataset.f; pintarLista(); }
  const a = e.target.closest('[data-add]');
  if (a) {
    const p = mapa[a.dataset.add];
    if (garagem && !serve(p) && !confirm(`Essa peça não aparece como compatível com o ${garagem.modelo}. Quer pôr na sacola mesmo assim?`)) return;
    sacola.add({ id: p.id, nome: p.nome, var: `Cód. ${p.ref}`, preco: p.preco, foto: p.foto, un: p.un });
    toast(`${p.nome} na sacola`);
    a.textContent = '✓ Na sacola'; setTimeout(() => { a.innerHTML = addBtn(p).replace(/^<button[^>]*>|<\/button>$/g, ''); }, 1600);
  }
});
$('#f-busca').addEventListener('submit', (e) => { e.preventDefault(); termo = $('#q').value.trim(); filtroCat = 'todas'; pintarLista(); $('#catalogo').scrollIntoView({ behavior: 'smooth' }); });
$('#q').addEventListener('search', () => { if (!$('#q').value) { termo = ''; pintarLista(); } });

/* kit revisão */
const kitItens = KIT_REVISAO.itens.map(([id, q]) => ({ p: mapa[id], q }));
const kitCheio = kitItens.reduce((s, { p, q }) => s + p.preco * q, 0);
const kitPor = kitCheio * (1 - KIT_REVISAO.desconto);
$('#kit-lista').innerHTML = kitItens.map(({ p, q }) => `<li><span>${q}x ${esc(p.nome)}</span><span>${brl(p.preco * q)}</span></li>`).join('');
$('#kit-preco').innerHTML = `<s>${brl(kitCheio)}</s><b>${brl(kitPor)}</b><small>ou ${brl(kitPor * (1 - PIX))} no Pix</small>`;
$('#kit-add').addEventListener('click', () => {
  kitItens.forEach(({ p, q }) => sacola.add({ id: p.id, nome: p.nome, var: 'Kit revisão (-10%)', preco: +(p.preco * (1 - KIT_REVISAO.desconto)).toFixed(2), foto: p.foto, un: p.un }, q));
  toast('Kit revisão na sacola'); sacola.abrir(true);
});

pintarCats();
pintarGaragem();
bindWa();
