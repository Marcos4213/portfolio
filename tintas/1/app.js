import { $, $$, esc, brl, img, bindWa, toast, criarSacola } from '../../assets/vitrine/vitrine.js';
import { CORES, AMBIENTES, PRODUTOS, KIT } from './dados.js';

const PIX = 0.05;
const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
const corDe = (n) => CORES.find((c) => c.n === n) || CORES[0];
let cor = CORES[0];
let aba = 'tintas';
const sacola = criarSacola({
  chave: 'corcasa-sacola', loja: 'Cor & Casa Tintas', atendente: 'Cor & Casa', pixDesc: PIX,
  retiradaTxt: 'Retirar na loja', entregaTxt: 'Entrega em 24h', bairroPlaceholder: 'Ex.: Vila Galvão, Guarulhos',
  rodapeMsg: 'Podem fazer as cores e confirmar o prazo?',
  vazio: 'Sua sacola está vazia. Teste uma cor e calcule as latas.',
  nota: 'A cor é feita depois que o vendedor confirma. O pedido fecha no WhatsApp.',
});

/* ambientes */
$('#amb').innerHTML = AMBIENTES.map((a) => `<button type="button" class="am" data-amb="${a.id}"><span class="am-f">${img(a.foto, a.nome, '(min-width:1100px) 190px, 64vw')}<i style="background:${corDe(a.cor).h}" aria-hidden="true"></i></span><span><b>${esc(a.nome)}</b><small>${esc(a.dica)} · ${esc(a.cor)}</small></span></button>`).join('');

/* simulador */
$('#paleta').innerHTML = CORES.map((c) => `<button type="button" class="cor" data-cor="${esc(c.n)}" style="background:${c.h}" aria-label="${esc(c.n)}" aria-pressed="${c === cor}" title="${esc(c.n)}"></button>`).join('');
$('#c-cor').innerHTML = CORES.map((c) => `<option>${esc(c.n)}</option>`).join('');
function usarCor(c) {
  cor = c;
  $('#tinta').style.backgroundColor = c.h; $('#rot-cor').textContent = c.n;
  $('#esc-i').style.background = c.h; $('#esc-n').textContent = c.n;
  $$('#paleta .cor').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cor === c.n)));
  $('#c-cor').value = c.n; calcular();
}
const antes = $('#antes');
const mostra = (on) => { $('#tinta').style.opacity = on ? '0' : '1'; antes.textContent = on ? 'Antes' : 'Segure para ver antes'; };
['pointerdown'].forEach((ev) => antes.addEventListener(ev, () => mostra(true)));
['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => antes.addEventListener(ev, () => mostra(false)));
antes.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') mostra(true); });
antes.addEventListener('keyup', () => mostra(false));
$('#amostra').addEventListener('click', () => { sacola.add({ id: 'amostra', nome: 'Amostra de cor 200 ml', var: cor.n, preco: 14.9, foto: 'img/latinhas' }); toast(`Amostra ${cor.n} na sacola`); });

/* calculadora */
const st = { p: 1, j: 1, d: 2 };
const lim = { p: [0, 6], j: [0, 8], d: [1, 4] };
let calc = { latas: [], total: 0 };
function calcular() {
  const n = (s) => Math.max(0, parseFloat($(s).value.replace(',', '.')) || 0);
  const l = n('#c-l'), c = n('#c-c'), h = n('#c-h');
  let area = 2 * (l + c) * h - st.p * 1.6 - st.j * 1.5;
  if ($('#c-teto').checked) area += l * c;
  area = Math.max(0, area);
  const rend = +$('#c-s').value;
  const litros = (area * st.d / rend) * 1.15;
  let best = null;
  for (let a = 0; a <= Math.ceil(litros / 18); a++) {
    const g = Math.ceil(Math.max(0, litros - a * 18) / 3.6);
    const custo = a * mapa['acr-18'].preco + g * mapa['acr-36'].preco;
    if (!best || custo < best.custo - 0.01) best = { a, g, custo };
  }
  calc = { latas: [], total: best ? best.custo : 0 };
  if (best?.a) calc.latas.push({ p: mapa['acr-18'], q: best.a });
  if (best?.g) calc.latas.push({ p: mapa['acr-36'], q: best.g });
  $('#r-a').textContent = `${area.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} m²`;
  $('#r-l').textContent = `${litros.toLocaleString('pt-BR', { maximumFractionDigits: 1 })} L`;
  $('#r-latas').innerHTML = calc.latas.length ? calc.latas.map(({ p, q }) => `<div class="lata"><img src="${p.foto}-800.webp" alt="" width="56" height="56" loading="lazy"><span><b>${q}× ${esc(p.nome.replace('Tinta acrílica premium fosca', 'Acrílica fosca'))}</b><small>${esc(cor.n)} · ${brl(p.preco)} cada</small></span><strong>${brl(p.preco * q)}</strong></div>`).join('')
    : '<p class="obs">Preencha as medidas para ver as latas.</p>';
  $('#r-t').textContent = brl(calc.total);
}
$$('[data-st]').forEach((b) => b.addEventListener('click', () => {
  const k = b.dataset.st; st[k] = Math.min(lim[k][1], Math.max(lim[k][0], st[k] + +b.dataset.d)); $(`#c-${k}`).textContent = st[k]; calcular();
}));
['#c-l', '#c-c', '#c-h', '#c-s', '#c-teto'].forEach((s) => $(s).addEventListener('input', calcular));
$('#c-cor').addEventListener('change', () => usarCor(corDe($('#c-cor').value)));
$('#r-add').addEventListener('click', () => {
  if (!calc.latas.length) { toast('Preencha as medidas primeiro.'); return; }
  calc.latas.forEach(({ p, q }) => sacola.add({ id: p.id, nome: p.nome, var: cor.n, preco: p.preco, foto: p.foto }, q));
  toast('Latas na sacola'); sacola.abrir(true);
});

/* loja */
function card(p) {
  const off = p.de ? `<span class="pc-off">-${Math.round((1 - p.preco / p.de) * 100)}%</span>` : '';
  return `<article class="pc"><div class="pc-f">${img(p.foto, p.nome, '(min-width:1100px) 280px, (min-width:760px) 33vw, 50vw')}${off}</div>
  <div class="pc-b"><h3>${esc(p.nome)}</h3><span class="rd">${esc(p.rend)}</span>
  <div class="pr">${p.de ? `<s>${brl(p.de)}</s>` : ''}<b>${brl(p.preco)}</b><small>${brl(p.preco * (1 - PIX))} no Pix</small></div>
  ${p.cor ? `<label class="sr" for="cor-${p.id}">Cor</label><select id="cor-${p.id}" data-corp="${p.id}">${CORES.map((c) => `<option${c === cor ? ' selected' : ''}>${esc(c.n)}</option>`).join('')}</select>` : ''}
  <button type="button" class="add" data-add="${p.id}">Adicionar</button></div></article>`;
}
const pintarLoja = () => {
  $$('#tabs button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === aba)));
  $('#grade').innerHTML = PRODUTOS.filter((p) => p.cat === aba).map(card).join('');
};

/* kit */
const kitItens = KIT.itens.map((id) => mapa[id]);
const kitCheio = kitItens.reduce((s, p) => s + p.preco, 0);
$('#kit-l').innerHTML = kitItens.map((p) => `<li><span>${esc(p.nome)}</span><span>${brl(p.preco)}</span></li>`).join('');
$('#kit-p').innerHTML = `<s>${brl(kitCheio)}</s><b>${brl(kitCheio * (1 - KIT.desconto))}</b>`;
$('#kit-add').addEventListener('click', () => {
  kitItens.forEach((p) => sacola.add({ id: p.id, nome: p.nome, var: 'Kit quarto (-15%)', preco: +(p.preco * (1 - KIT.desconto)).toFixed(2), foto: p.foto }));
  toast('Kit na sacola'); sacola.abrir(true);
});

document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-cor]'); if (c) usarCor(corDe(c.dataset.cor));
  const a = e.target.closest('[data-amb]');
  if (a) { const amb = AMBIENTES.find((x) => x.id === a.dataset.amb); usarCor(corDe(amb.cor)); $('#simulador').scrollIntoView({ behavior: 'smooth', block: 'start' }); toast(`${amb.nome}: ${amb.cor}`); }
  const t = e.target.closest('[data-tab]'); if (t) { aba = t.dataset.tab; pintarLoja(); }
  const ad = e.target.closest('[data-add]');
  if (ad) { const p = mapa[ad.dataset.add]; const v = p.cor ? $(`[data-corp="${p.id}"]`).value : ''; sacola.add({ id: p.id, nome: p.nome, var: v, preco: p.preco, foto: p.foto }); toast(`${p.nome} na sacola`); }
});

pintarLoja(); usarCor(cor); bindWa();
