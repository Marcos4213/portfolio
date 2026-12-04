import { $, $$, esc, brl, img, bindWa, toast, wa, criarSacola } from '../../assets/vitrine/vitrine.js';
import { DESEJOS, PRODUTOS, PACOTES } from './dados.js';

const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));
let filtro = 'todos';
const sacola = criarSacola({
  chave: 'g47-sacola', loja: 'Garagem 47', atendente: 'Garagem 47', pixDesc: 0,
  retiradaTxt: 'Instalar na loja', entregaTxt: 'Só retirar a peça', bairroPlaceholder: 'Seu bairro (opcional)',
  extraLabel: 'Carro e ano', extraPlaceholder: 'Ex.: HB20 2019',
  rodapeMsg: 'Pode confirmar se serve no meu carro e qual o primeiro horário para instalar?',
  vazio: 'Nada na sacola ainda. Escolha um pacote ou um produto.',
  nota: 'Pagamento só na loja: Pix, débito ou até 10x no cartão.',
});

/* desejos */
$('#desejos-g').innerHTML = DESEJOS.map((d) => `<button type="button" class="dj" data-desejo="${d.id}">${img(d.foto, '', '(min-width:900px) 33vw, 50vw')}<i aria-hidden="true">→</i><b>${esc(d.nome)}</b><span>${esc(d.sub)}</span></button>`).join('');

/* pacotes */
const pkPreco = (pk) => {
  const cheio = pk.itens.reduce((s, id) => s + mapa[id].preco + mapa[id].inst, 0);
  return { cheio, por: Math.round(cheio * (1 - pk.desconto)) };
};
$('#pacotes-g').innerHTML = PACOTES.map((pk, i) => {
  const { cheio, por } = pkPreco(pk);
  return `<article class="pk${i === 0 ? ' top' : ''}">
    <div class="pk-f">${img(pk.foto, pk.nome, '(min-width:960px) 400px, 100vw')}<span class="mono">${i === 0 ? 'Mais vendido' : `-${Math.round(pk.desconto * 100)}%`}</span></div>
    <div class="pk-b"><h3>${esc(pk.nome)}</h3><p>${esc(pk.desc)}</p>
      <ul>${pk.itens.map((id) => `<li>${esc(mapa[id].nome)}</li>`).join('')}<li>Instalação inclusa</li></ul>
      <div class="pk-preco"><s>${brl(cheio)}</s><b>${brl(por)}</b><small>com instalação · ou 10x de ${brl(por / 10)} sem juros</small></div>
      <button type="button" class="btn ${i === 0 ? 'btn-acc' : 'btn-ghost'}" data-pk="${pk.id}">Quero esse pacote</button>
    </div></article>`;
}).join('');

/* produtos */
$('#tabs').innerHTML = [['todos', 'Todos'], ...DESEJOS.map((d) => [d.id, d.nome])].map(([id, n]) => `<button type="button" class="tab" data-tab="${id}" aria-pressed="${id === filtro}">${esc(n)}</button>`).join('');
function card(p) {
  const tag = p.de ? `<span class="pc-tag hot">-${Math.round((1 - p.preco / p.de) * 100)}%</span>` : p.destaque ? `<span class="pc-tag">${esc(p.destaque)}</span>` : '';
  const opt = p.servico ? `<span class="opt" style="cursor:default">Serviço feito na loja</span>`
    : p.inst ? `<label class="opt"><input type="checkbox" data-inst="${p.id}" checked> Com instalação (+${brl(p.inst)})</label>`
      : `<span class="opt" style="cursor:default">Instalação grátis</span>`;
  return `<article class="pc">
    <div class="pc-f">${img(p.foto, p.nome, '(min-width:1100px) 280px, (min-width:760px) 33vw, 50vw')}${tag}</div>
    <div class="pc-b"><span class="t">⏱ ${esc(p.tempo)}</span><h3>${esc(p.nome)}</h3>
      <div class="pr">${p.de ? `<s>${brl(p.de)}</s>` : ''}<b>${brl(p.preco)}</b><small>10x de ${brl(p.preco / 10)}</small></div>
      ${opt}<button type="button" class="add" data-add="${p.id}">Adicionar</button></div></article>`;
}
function pintar() {
  $$('#tabs .tab').forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.tab === filtro)));
  $('#grade').innerHTML = PRODUTOS.filter((p) => filtro === 'todos' || p.d === filtro).map(card).join('');
}

/* agenda */
const DIAS = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const HORAS = ['9h', '10h30', '13h', '14h30', '16h'];
const ag = { dia: null, hora: null };
const hoje = new Date();
const dias = [];
for (let i = 1; dias.length < 6; i++) { const d = new Date(hoje); d.setDate(hoje.getDate() + i); if (d.getDay() !== 0) dias.push(d); }
$('#dias').innerHTML = dias.map((d, i) => `<button type="button" class="slot" data-dia="${i}" aria-pressed="false"><small>${DIAS[d.getDay()]}</small>${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}</button>`).join('');
const pintarHoras = () => {
  const d = ag.dia !== null ? dias[ag.dia] : null;
  $('#horas').innerHTML = HORAS.map((h, i) => {
    const sab = d && d.getDay() === 6 && i > 2; const ocup = d && (d.getDate() + i) % 4 === 0;
    return `<button type="button" class="slot" data-hora="${h}" aria-pressed="${ag.hora === h}" ${sab || ocup ? 'disabled aria-label="' + h + ' ocupado"' : ''}>${h}</button>`;
  }).join('');
};
$('#ag-serv').innerHTML = ['Não sei ainda, quero orientação', ...PACOTES.map((p) => p.nome), ...PRODUTOS.map((p) => p.nome)].map((s) => `<option>${esc(s)}</option>`).join('');
const atualizarAgenda = () => {
  const d = ag.dia !== null ? dias[ag.dia] : null;
  const quando = d ? `${DIAS[d.getDay()]}, ${d.toLocaleDateString('pt-BR')}${ag.hora ? ` às ${ag.hora}` : ''}` : '';
  $('#ag-res').textContent = d && ag.hora ? `Pedido de horário: ${quando} — ${$('#ag-serv').value}.` : 'Escolha um dia e um horário.';
  $('#ag-env').href = wa(`Oi, Garagem 47! Quero agendar uma instalação.\nServiço: ${$('#ag-serv').value}\nCarro: ${$('#ag-carro').value || '(vou informar)'}\nHorário: ${quando || '(a combinar)'}\nPode confirmar?`);
};
document.addEventListener('click', (e) => {
  const dia = e.target.closest('[data-dia]');
  if (dia) { ag.dia = +dia.dataset.dia; ag.hora = null; $$('[data-dia]').forEach((b) => b.setAttribute('aria-pressed', String(b === dia))); pintarHoras(); atualizarAgenda(); }
  const h = e.target.closest('[data-hora]');
  if (h && !h.disabled) { ag.hora = h.dataset.hora; $$('[data-hora]').forEach((b) => b.setAttribute('aria-pressed', String(b === h))); atualizarAgenda(); }
  const t = e.target.closest('[data-tab]');
  if (t) { filtro = t.dataset.tab; pintar(); }
  const dj = e.target.closest('[data-desejo]');
  if (dj) { filtro = dj.dataset.desejo; pintar(); $('#produtos').scrollIntoView({ behavior: 'smooth' }); }
  const a = e.target.closest('[data-add]');
  if (a) {
    const p = mapa[a.dataset.add];
    const comInst = !!$(`[data-inst="${p.id}"]`)?.checked;
    sacola.add({ id: p.id, nome: p.nome, var: p.servico ? 'serviço na loja' : comInst ? 'com instalação' : p.inst ? 'só a peça' : 'instalação grátis', preco: p.preco + (comInst ? p.inst : 0), foto: p.foto });
    toast(`${p.nome} na sacola`);
  }
  const pk = e.target.closest('[data-pk]');
  if (pk) {
    const P = PACOTES.find((x) => x.id === pk.dataset.pk);
    sacola.add({ id: 'pk-' + P.id, nome: P.nome, var: 'pacote com instalação', preco: pkPreco(P).por, foto: P.foto });
    toast(`${P.nome} na sacola`); sacola.abrir(true);
  }
});
$('#ag-serv').addEventListener('change', atualizarAgenda);
$('#ag-carro').addEventListener('input', atualizarAgenda);
$('#ag-env').addEventListener('click', (e) => { if (ag.dia === null || !ag.hora) { e.preventDefault(); toast('Escolha o dia e o horário primeiro.'); } });

pintar(); pintarHoras(); atualizarAgenda(); bindWa();
