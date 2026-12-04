import { $, $$, esc, bindWa, toast, wa } from '../../assets/vitrine/vitrine.js';

const DANOS = [
  { id: 'Risco', foto: 'img/risco', txt: 'Risco de chave, de garagem ou de raspão. Muitos saem só com polimento.', prazo: '1 dia' },
  { id: 'Amassado', foto: 'img/amassado-2', txt: 'Granizo, porta de estacionamento, batidinha. Martelinho de ouro quando a tinta não trincou.', prazo: '1 dia' },
  { id: 'Para-choque', foto: 'img/parachoque', txt: 'Rachado, solto ou ralado. Reparamos o plástico e pintamos na cor.', prazo: '2 a 3 dias' },
  { id: 'Colisão', foto: 'img/frente', txt: 'Batida com várias peças, farol e longarina. Fazemos com seguro ou particular.', prazo: '7 a 10 dias' },
  { id: 'Pintura queimada', foto: 'img/amassado', txt: 'Verniz descascando, capô e teto queimados de sol. Repintamos a peça inteira.', prazo: '3 a 4 dias' },
  { id: 'Polimento', foto: 'img/polimento', txt: 'Brilho de volta, riscos finos e marcas de lavagem. Com vitrificação opcional.', prazo: '1 dia' },
];
const PECAS = ['Para-choque dianteiro', 'Para-choque traseiro', 'Capô', 'Porta', 'Para-lama', 'Lateral/caixa de ar', 'Teto', 'Tampa traseira', 'Retrovisor'];
const SEGURO = ['Particular', 'Pelo meu seguro', 'Seguro do terceiro'];
const sel = { tipo: new Set(), peca: new Set(), seguro: new Set(['Particular']) };

$('#danos').innerHTML = DANOS.map((d) => `<article class="dn"><img src="${d.foto}-800.webp" alt="${esc(d.id)}" width="800" height="534" loading="lazy"><div class="dn-b"><h3>${esc(d.id)}</h3><p>${esc(d.txt)}</p><div class="dn-pe"><span class="prazo">⏱ ${esc(d.prazo)}</span><button type="button" data-orcar="${esc(d.id)}">Orçar →</button></div></div></article>`).join('');
const grupos = { tipo: DANOS.map((d) => d.id), peca: PECAS, seguro: SEGURO };
$$('[data-grupo]').forEach((g) => { g.innerHTML = grupos[g.dataset.grupo].map((o) => `<button type="button" class="op" data-op="${esc(o)}" aria-pressed="${sel[g.dataset.grupo].has(o)}">${esc(o)}</button>`).join(''); });

const msg = () => {
  const m = $('#o-modelo').value.trim(), a = $('#o-ano').value.trim(), c = $('#o-cor').value.trim();
  return `Oi, Verniz! Quero um orçamento por foto.\nO que aconteceu: ${[...sel.tipo].join(', ') || '(não marquei)'}\nOnde: ${[...sel.peca].join(', ') || '(não marquei)'}\nCarro: ${[m, a, c].filter(Boolean).join(' · ') || '(vou informar)'}\nSeguro: ${[...sel.seguro][0]}\nVou mandar 3 fotos agora: de longe, de perto e de lado.`;
};
const atualizar = () => {
  const ok = sel.tipo.size && sel.peca.size;
  $('#o-resumo').textContent = ok ? msg().split('\n').slice(1, 5).join('\n') : 'Marque pelo menos o que aconteceu e onde foi.';
  $('#o-enviar').href = wa(msg());
};
document.addEventListener('click', (e) => {
  const op = e.target.closest('[data-op]');
  if (op) {
    const g = op.closest('[data-grupo]'); const s = sel[g.dataset.grupo]; const v = op.dataset.op;
    if (g.hasAttribute('data-unico')) { s.clear(); s.add(v); $$('[data-op]', g).forEach((b) => b.setAttribute('aria-pressed', String(b === op))); }
    else { s.has(v) ? s.delete(v) : s.add(v); op.setAttribute('aria-pressed', String(s.has(v))); }
    atualizar();
  }
  const o = e.target.closest('[data-orcar]');
  if (o) {
    sel.tipo.add(o.dataset.orcar);
    $$('[data-grupo="tipo"] [data-op]').forEach((b) => b.setAttribute('aria-pressed', String(sel.tipo.has(b.dataset.op))));
    atualizar(); $('#orcamento').scrollIntoView({ behavior: 'smooth' }); toast(`${o.dataset.orcar} marcado no orçamento`);
  }
});
['#o-modelo', '#o-ano', '#o-cor'].forEach((s) => $(s).addEventListener('input', atualizar));
$('#o-enviar').addEventListener('click', (e) => { if (!sel.tipo.size || !sel.peca.size) { e.preventDefault(); toast('Marque o que aconteceu e onde foi.'); } });

/* antes e depois */
const cmp = $('#cmp'), r = $('#cmp-r');
r.addEventListener('input', () => cmp.style.setProperty('--x', r.value + '%'));

atualizar(); bindWa();
