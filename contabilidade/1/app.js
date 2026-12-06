import { $, $$, esc, bindWa, toast, wa } from '../../assets/vitrine/vitrine.js';

const SERVICOS = [
 {
  "id": "Abertura de empresa",
  "ico": "building",
  "txt": "Do CNPJ ao alvará, com orientação sobre o melhor formato para o seu negócio.",
  "itens": [
   "Escolha de regime e atividade",
   "Registro e licenças",
   "Primeiras obrigações"
  ],
  "tag": "1ª etapa"
 },
 {
  "id": "Troca de contador",
  "ico": "swap",
  "txt": "A gente pede os arquivos ao contador atual e organiza a entrada sem deixar pendência.",
  "itens": [
   "Levantamento do que já existe",
   "Conferência de obrigações",
   "Sem interromper a rotina"
  ],
  "tag": "Sem pressa"
 },
 {
  "id": "Contabilidade mensal",
  "ico": "book",
  "txt": "Balancete, impostos e obrigações em dia, com resumo do mês em linguagem simples.",
  "itens": [
   "Simples, Presumido e MEI",
   "Guia com lembrete",
   "Dúvidas respondidas"
  ],
  "tag": "Todo mês"
 },
 {
  "id": "Folha e departamento pessoal",
  "ico": "users",
  "txt": "Admissão, folha, férias, rescisão e eSocial no mesmo canal da contabilidade.",
  "itens": [
   "Contratos e admissões",
   "Folha mensal",
   "Obrigações trabalhistas"
  ],
  "tag": "Equipe"
 },
 {
  "id": "Planejamento tributário",
  "ico": "chart",
  "txt": "Revisão do regime para entender se faz sentido continuar onde está ou mudar.",
  "itens": [
   "Comparativo de regimes",
   "Análise de pró-labore",
   "Conversa sem compromisso"
  ],
  "tag": "Estratégia"
 },
 {
  "id": "Regularização",
  "ico": "shield",
  "txt": "Atrasos, declarações pendentes e parcelamentos organizados com um plano claro.",
  "itens": [
   "Diagnóstico da situação",
   "Declarações em atraso",
   "Parcelamentos"
  ],
  "tag": "Pendências"
 }
];
const ICONES = {"building": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 9h.01M12 9h.01M16 9h.01M8 13h.01M12 13h.01M16 13h.01\"/></svg>", "swap": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7\"/></svg>", "book": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z\"/><path d=\"M8 8h8M8 12h8\"/></svg>", "users": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"9\" cy=\"8\" r=\"3.5\"/><path d=\"M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6.5 6.5 0 0 1 3.5 5.5\"/></svg>", "chart": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 20V10M10 20V4M16 20v-7M22 20H2\"/></svg>", "shield": "<svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6z\"/><path d=\"m9 12 2 2 4-4\"/></svg>"};
const SITUACAO = ['Quero abrir empresa', 'Sou MEI', 'Tenho empresa no Simples Nacional', 'Tenho empresa no Lucro Presumido', 'Sou autônomo'];
const RAMO = ['Comércio', 'Serviços', 'Indústria', 'Profissional liberal', 'Alimentação'];
const FUNC = ['Sem funcionários', '1 a 5', '6 a 20', 'Mais de 20'];
const DOCS = ['CNPJ e contrato social', 'Certificado digital (se tiver)', 'Última guia de imposto paga', 'Notas fiscais emitidas nos últimos meses', 'Relação de funcionários (se houver)', 'Nome e contato do contador atual'];
const sel = { situacao: new Set(), servico: new Set(), ramo: new Set(), func: new Set() };

$('#srv').innerHTML = SERVICOS.map((s) => `<article class="sv"><div class="sv-top"><i>${ICONES[s.ico]}</i><span class="tag">${esc(s.tag)}</span></div><h3>${esc(s.id)}</h3><p>${esc(s.txt)}</p><ul>${s.itens.map((i) => `<li>${esc(i)}</li>`).join('')}</ul><div class="sv-pe"><button type="button" data-pedir="${esc(s.id)}">Pedir proposta →</button></div></article>`).join('');
const grupos = { situacao: SITUACAO, servico: SERVICOS.map((s) => s.id), ramo: RAMO, func: FUNC };
$$('[data-grupo]').forEach((g) => { g.innerHTML = grupos[g.dataset.grupo].map((o) => `<button type="button" class="op" data-op="${esc(o)}" aria-pressed="false">${esc(o)}</button>`).join(''); });

const msg = () => {
  const l = (k) => [...sel[k]].join(', ');
  return `Oi, Âncora! Quero uma proposta de contabilidade.\nSituação: ${l('situacao') || '(vou contar por aqui)'}\nPreciso de: ${l('servico') || '(vou contar por aqui)'}\nRamo: ${l('ramo') || '(vou informar)'}\nFuncionários: ${l('func') || '(vou informar)'}\nPodemos conversar hoje?`;
};
const atualizar = () => {
  const ok = sel.situacao.size || sel.servico.size;
  $('#s-resumo').textContent = ok ? msg() : 'Marque a sua situação ou o que você precisa.';
  $('#s-enviar').href = wa(msg());
};
document.addEventListener('click', (e) => {
  const op = e.target.closest('[data-op]');
  if (op) {
    const g = op.closest('[data-grupo]'); const s = sel[g.dataset.grupo]; const v = op.dataset.op;
    if (g.hasAttribute('data-unico')) { const was = s.has(v); s.clear(); if (!was) s.add(v); $$('[data-op]', g).forEach((b) => b.setAttribute('aria-pressed', String(s.has(b.dataset.op)))); }
    else { s.has(v) ? s.delete(v) : s.add(v); op.setAttribute('aria-pressed', String(s.has(v))); }
    atualizar();
  }
  const p = e.target.closest('[data-pedir]');
  if (p) {
    sel.servico.add(p.dataset.pedir);
    $$('[data-grupo="servico"] [data-op]').forEach((b) => b.setAttribute('aria-pressed', String(sel.servico.has(b.dataset.op))));
    atualizar(); $('#proposta').scrollIntoView({ behavior: 'smooth' }); toast(`${p.dataset.pedir} marcado na proposta`);
  }
});
$('#s-enviar').addEventListener('click', (e) => { if (!sel.situacao.size && !sel.servico.size) { e.preventDefault(); toast('Marque a sua situação ou o que você precisa.'); } });

/* checklist de troca de contador */
const lista = $('#c-lista');
lista.innerHTML = DOCS.map((d, i) => `<label><input type="checkbox" data-d="${i}"><span>${esc(d)}</span></label>`).join('');
const cAtual = () => {
  const marc = $$('input:checked', lista).map((i) => DOCS[+i.dataset.d]);
  const pct = Math.round((marc.length / DOCS.length) * 100);
  $('#c-bar i').style.width = pct + '%'; $('#c-bar').setAttribute('aria-valuenow', pct);
  $('#c-txt').textContent = `${marc.length} de ${DOCS.length} itens separados. O que faltar, a gente te orienta a conseguir.`;
  $('#c-enviar').href = wa(`Oi, Âncora! Quero trocar de contador.\nJá tenho: ${marc.join('; ') || '(ainda não separei nada)'}\nPode me orientar nos próximos passos?`);
};
lista.addEventListener('change', cAtual);

atualizar(); cAtual(); bindWa();
