import { $, $$, esc, brl, img, bindWa, toast, wa, criarSacola } from '../../assets/vitrine/vitrine.js';
import { DEPS, PRODUTOS, BAIRROS } from './dados.js';

const PIX = 0.05;
const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
const sacola = criarSacola({
  chave: 'bomlar-sacola', loja: 'Bom Lar Materiais', atendente: 'Bom Lar', pixDesc: PIX,
  retiradaTxt: 'Retirar no balcão (1h)', entregaTxt: 'Entregar na obra', bairroPlaceholder: 'Bairro e rua da obra',
  rodapeMsg: 'Podem confirmar o estoque e o horário da entrega?',
  vazio: 'Seu carrinho está vazio. Ou mande a lista de material pelo WhatsApp.',
});

const card = (p) => `<article class="pc"><div class="pc-f">${img(p.foto, p.nome, '(min-width:1000px) 230px, (min-width:700px) 30vw, 46vw')}${p.de ? `<span class="pc-off">-${Math.round((1 - p.preco / p.de) * 100)}%</span>` : ''}</div>
  <div class="pc-b"><h3>${esc(p.nome)}</h3><div class="pr">${p.de ? `<s>${brl(p.de)}</s>` : ''}<b>${brl(p.preco)}</b><small>${brl(p.preco * (1 - PIX))} no Pix</small></div><button type="button" class="add" data-add="${p.id}">Adicionar</button></div></article>`;

$('#depnav').innerHTML = DEPS.map((d) => `<li><button type="button" data-dep="${d.id}">${esc(d.nome)}</button></li>`).join('') + '<li><button type="button" data-ir="#lista">Lista de material</button></li><li><button type="button" data-ir="#entrega">Entrega</button></li><li><button type="button" data-ir="#pro">Para profissionais</button></li>';
$('#deps').innerHTML = DEPS.map((d) => `<button type="button" class="dp" data-dep="${d.id}"><span>${img(d.foto, '', '(min-width:900px) 190px, 31vw')}</span>${esc(d.nome)}</button>`).join('');
$('#rail-of').innerHTML = PRODUTOS.filter((p) => p.oferta).map(card).join('');
$$('[data-rail]').forEach((r) => { const ds = r.dataset.rail.split(','); r.innerHTML = PRODUTOS.filter((p) => ds.includes(p.dep)).map(card).join(''); });

const secDe = (dep) => ({ pintura: '#sec-pintura', ferramentas: '#sec-ferramentas', eletrica: '#sec-ferramentas', escadas: '#sec-ferramentas', hidraulica: '#sec-hidraulica', jardim: '#sec-hidraulica' }[dep]);

/* cronômetro até meia-noite */
const crono = $$('#crono span');
const tic = () => { const a = new Date(), m = new Date(a); m.setHours(24, 0, 0, 0); let s = Math.max(0, Math.floor((m - a) / 1000)); const h = Math.floor(s / 3600); s -= h * 3600; const mi = Math.floor(s / 60); s -= mi * 60; [h, mi, s].forEach((v, i) => { crono[i].textContent = String(v).padStart(2, '0'); }); };
tic(); setInterval(tic, 1000);

/* lista de material */
const opts = BAIRROS.map(([b]) => `<option>${esc(b)}</option>`).join('');
$('#ls-bairro').innerHTML = opts; $('#fr-b').innerHTML = opts;
const lsMsg = () => `Oi, Bom Lar! Quero orçamento desta lista de material:\n${$('#ls-txt').value.trim() || '(vou mandar a foto da lista)'}\nObra no bairro: ${$('#ls-bairro').value}\nNome: ${$('#ls-nome').value.trim() || '(não informado)'}`;
const lsAtual = () => { $('#ls-env').href = wa(lsMsg()); };
['#ls-txt', '#ls-nome', '#ls-bairro'].forEach((s) => $(s).addEventListener('input', lsAtual));
$('#ls-env').addEventListener('click', (e) => { if (!$('#ls-txt').value.trim()) { e.preventDefault(); toast('Cole pelo menos um item da lista.'); $('#ls-txt').focus(); } });

/* frete */
const frAtual = () => { const b = BAIRROS.find(([n]) => n === $('#fr-b').value); $('#fr-v').textContent = b[1] === null ? 'Consulte' : b[1] === 0 ? 'Grátis' : brl(b[1]); $('#fr-p').textContent = b[2]; };
$('#fr-b').addEventListener('change', frAtual);

/* pro */
const proAtual = () => { $('#pro-env').href = wa(`Oi, Bom Lar! Quero fazer o cadastro Bom Lar Pro.\nNome: ${$('#pro-n').value.trim() || '(vou informar)'}\nProfissão: ${$('#pro-p').value}`); };
['#pro-n', '#pro-p'].forEach((s) => $(s).addEventListener('input', proAtual));

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-add]');
  if (a) { const p = mapa[a.dataset.add]; sacola.add({ id: p.id, nome: p.nome, preco: p.preco, foto: p.foto }); toast(`${p.nome} no carrinho`); }
  const d = e.target.closest('[data-dep],[data-busca]');
  if (d) { const s = secDe(d.dataset.dep || d.dataset.busca); if (s) $(s).scrollIntoView({ behavior: 'smooth' }); }
  const ir = e.target.closest('[data-ir]'); if (ir) $(ir.dataset.ir).scrollIntoView({ behavior: 'smooth' });
  const ex = e.target.closest('[data-ex]');
  if (ex) { const t = $('#ls-txt'); t.value = (t.value.trim() ? t.value.trim() + '\n' : '') + ex.dataset.ex; lsAtual(); }
});
$('#f-busca').addEventListener('submit', (e) => {
  e.preventDefault();
  const q = $('#q').value.trim().toLowerCase(); if (!q) return;
  const p = PRODUTOS.find((x) => `${x.nome} ${x.dep}`.toLowerCase().includes(q));
  if (p) { $(secDe(p.dep)).scrollIntoView({ behavior: 'smooth' }); toast(`Achamos: ${p.nome}`); }
  else { $('#ls-txt').value = q; lsAtual(); $('#lista').scrollIntoView({ behavior: 'smooth' }); toast('Não está no site: mande na lista que a gente procura.'); }
});

lsAtual(); frAtual(); proAtual(); bindWa();
