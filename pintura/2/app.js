import { $, $$, esc, bindWa, toast, wa } from '../../assets/vitrine/vitrine.js';

const SV = [
  { n: '01', id: 'Pintura completa', foto: 'img/cabine-carro', alt: 'Carro protegido dentro da cabine de pintura', txt: 'Desmontagem de frisos, maçanetas e lanternas, preparação peça por peça e pintura na cabine com estufa.', itens: ['Medição de espessura antes e depois', 'Verniz alto sólido em duas demãos', 'Polimento final de três etapas'], de: 'R$ 9.800', prazo: '15 a 20 dias' },
  { n: '02', id: 'Troca de cor', foto: 'img/vermelho', alt: 'Capô vermelho com reflexo', txt: 'Mudança de cor com pintura de batentes, interior das portas e cofre do motor. Documentação orientada para o Detran.', itens: ['Cor sólida, metálica ou perolizada', 'Batentes e cofre na nova cor', 'Laudo para alteração no documento'], de: 'R$ 14.500', prazo: '20 a 25 dias' },
  { n: '03', id: 'PPF', foto: 'img/fita', alt: 'Película de proteção sendo aplicada na lataria', txt: 'Película transparente de poliuretano que segura pedra, risco de lavagem e excremento de pássaro. Autorregenera no calor.', itens: ['Frente completa ou carro inteiro', 'Corte por software, sem estilete na lataria', 'Garantia do fabricante da película'], de: 'R$ 4.900', prazo: '2 a 4 dias' },
  { n: '04', id: 'Vitrificação', foto: 'img/brilho', alt: 'Lataria vermelha com brilho intenso', txt: 'Camada cerâmica sobre o verniz que deixa a água escorrer e mantém o brilho por anos com lavagem simples.', itens: ['Descontaminação e polimento antes', 'Duas camadas de coating', 'Manutenção anual inclusa no 1º ano'], de: 'R$ 2.200', prazo: '2 dias' },
  { n: '05', id: 'Polimento técnico', foto: 'img/polimento-2', alt: 'Profissional polindo a lataria com politriz', txt: 'Correção de micro-riscos e marcas de lavagem em etapas, com medição para não tirar verniz demais.', itens: ['Corte, refino e lustro', 'Faróis polidos inclusos', 'Relatório com antes e depois'], de: 'R$ 1.200', prazo: '1 a 2 dias' },
];
$('#svs').innerHTML = SV.map((s) => `<article class="sv">
  <div class="sv-f"><img src="${s.foto}-800.webp" srcset="${s.foto}-800.webp 800w, ${s.foto}-1600.webp 1600w" sizes="(min-width:900px) 620px, 100vw" alt="${esc(s.alt)}" width="800" height="534" loading="lazy"><span>${s.n}</span></div>
  <div><h3>${esc(s.id)}</h3><p>${esc(s.txt)}</p><ul>${s.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
  <div class="sv-pe"><span><small>A partir de</small><b>${s.de}</b></span><span><small>Prazo</small><b style="font-size:1rem">${s.prazo}</b></span><button type="button" data-sv="${esc(s.id)}">Orçar →</button></div></div>
</article>`).join('');

const OPC = ['Risco', 'Amassado', 'Pintura queimada', 'Repintar', 'PPF', 'Vitrificar'];
const marcadas = new Map();
let servico = '';
const pecas = $$('.carro .pc');
const pintar = () => {
  pecas.forEach((p) => p.setAttribute('aria-pressed', String(marcadas.has(p.dataset.peca))));
  $('#lista-p').innerHTML = marcadas.size ? [...marcadas].map(([k, v]) => `<div class="lp"><b>${esc(k)}</b><button type="button" data-tirar="${esc(k)}" aria-label="Tirar ${esc(k)}">✕</button><select data-op="${esc(k)}" aria-label="O que tem em ${esc(k)}">${OPC.map((o) => `<option${o === v ? ' selected' : ''}>${o}</option>`).join('')}</select></div>`).join('')
    : `<p class="vz">Toque nas peças do desenho${servico ? ` ou mande só “${esc(servico)}”` : ''}.</p>`;
  atualizar();
};
const msg = () => {
  const linhas = [...marcadas].map(([k, v]) => `• ${k}: ${v}`).join('\n');
  return `Olá, Cabine 21! Quero um orçamento${servico ? ` de ${servico}` : ''}.\n${linhas || '(vou explicar por aqui)'}\nCarro: ${$('#m-carro').value || '(vou informar)'}${$('#m-cor').value ? ` · ${$('#m-cor').value}` : ''}\nPosso mandar fotos?`;
};
const atualizar = () => { $('#m-env').href = wa(msg()); };
const toggle = (p) => { const k = p.dataset.peca; marcadas.has(k) ? marcadas.delete(k) : marcadas.set(k, servico === 'PPF' ? 'PPF' : 'Risco'); pintar(); };
pecas.forEach((p) => {
  p.addEventListener('click', () => toggle(p));
  p.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(p); } });
});
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-tirar]'); if (t) { marcadas.delete(t.dataset.tirar); pintar(); }
  const a = e.target.closest('[data-atalho]');
  if (a) {
    marcadas.clear(); servico = '';
    if (a.dataset.atalho === 'Pintura completa') { servico = 'pintura completa'; pecas.forEach((p) => marcadas.set(p.dataset.peca, 'Repintar')); }
    if (a.dataset.atalho === 'Frente') { servico = 'PPF'; ['Para-choque dianteiro', 'Capô', 'Para-lama dianteiro esquerdo', 'Para-lama dianteiro direito', 'Retrovisor esquerdo', 'Retrovisor direito'].forEach((k) => marcadas.set(k, 'PPF')); }
    pintar();
  }
  const s = e.target.closest('[data-sv]');
  if (s) { servico = s.dataset.sv; pintar(); $('#monte').scrollIntoView({ behavior: 'smooth' }); toast(`${servico}: agora toque nas peças`); }
});
document.addEventListener('change', (e) => { const s = e.target.closest('[data-op]'); if (s) { marcadas.set(s.dataset.op, s.value); atualizar(); } });
['#m-carro', '#m-cor'].forEach((s) => $(s).addEventListener('input', atualizar));

/* vistoria */
const NOMES = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
const dias = []; for (let i = 1; dias.length < 4; i++) { const d = new Date(); d.setDate(d.getDate() + i); if (d.getDay() && d.getDay() !== 6) dias.push(d); }
const v = { dia: 0, per: 'manhã' };
$('#dias').innerHTML = dias.map((d, i) => `<button type="button" data-vd="${i}" aria-pressed="${i === 0}">${NOMES[d.getDay()]}<small>${d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</small></button>`).join('');
const vAtual = () => { const d = dias[v.dia]; $('#v-env').href = wa(`Olá, Cabine 21! Quero agendar uma vistoria na ${NOMES[d.getDay()]}, ${d.toLocaleDateString('pt-BR')}, de ${v.per}. Meu carro é: `); };
document.addEventListener('click', (e) => {
  const d = e.target.closest('[data-vd]'); if (d) { v.dia = +d.dataset.vd; $$('[data-vd]').forEach((b) => b.setAttribute('aria-pressed', String(b === d))); vAtual(); }
  const p = e.target.closest('[data-per]'); if (p) { v.per = p.dataset.per; $$('[data-per]').forEach((b) => b.setAttribute('aria-pressed', String(b === p))); vAtual(); }
});
$('#m-env').addEventListener('click', (e) => { if (!marcadas.size && !servico) { e.preventDefault(); toast('Toque em pelo menos uma peça do desenho.'); } });

pintar(); vAtual(); bindWa();
