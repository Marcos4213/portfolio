import { readFileSync } from 'node:fs';
import { WHATSAPP } from './contato.mjs';

const base = readFileSync(new URL('./base.css', import.meta.url), 'utf8');
const layouts = readFileSync(new URL('./layouts.css', import.meta.url), 'utf8');
const runtime = readFileSync(new URL('./runtime.js', import.meta.url), 'utf8');

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export function img(id, alt, w = 1200, h = 900, eager = false) {
  const src = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;
  return `<img src="${src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"${eager ? ' fetchpriority="high"' : ''}>`;
}

const photo = (id, w, h) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=70`;

function headBits(s) {
  const vars =
    typeof s.vars === 'string'
      ? s.vars
      : Object.entries(s.vars || {})
          .map(([k, v]) => `${k}:${v}`)
          .join(';');
  return { vars, font: s.font };
}

export function renderSpec(s) {
  const { vars, font } = headBits(s);
  const nav = (s.nav || [])
    .map(([href, label]) => `<a href="${href}">${esc(label)}</a>`)
    .join('');
  const blocks = s.blocks.map((b) => renderBlock(b, s)).join('\n');
  const ctaMsg = s.ctaMsg || `Olá! Vi o site da ${s.nome} e quero ser atendido.`;
  const desc = esc(s.desc);
  return `<!DOCTYPE html>
<html lang="pt-BR" class="js">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(s.title)}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="${esc(s.theme)}">
<meta property="og:title" content="${esc(s.title)}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:image" content="${photo(s.og || s.blocks[0].photo, 1200, 630)}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' rx='3' fill='%23111'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${font}" rel="stylesheet">
<style>
${base}
${layouts}
body{${vars}}
${s.css || ''}
</style>
</head>
<body data-layout="${esc(s.layout)}" data-modulos="${s.blocks.length}" data-metodologia="${esc(s.metodologia)}">
<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<div class="progress" aria-hidden="true"></div>
${s.urgency ? `<div class="urgency">${esc(s.urgency)}</div>` : ''}
<nav class="nav">
  <a class="brand" href="#conteudo">${s.brand}</a>
  <div class="nav-links">${nav}</div>
  <a class="nav-cta" href="${wa(ctaMsg)}">${esc(s.cta)}</a>
  <button class="nav-burger" type="button" data-nav-btn aria-expanded="false" aria-label="Abrir menu">☰</button>
  <div class="nav-panel" data-nav-panel hidden>${nav}<a href="${wa(ctaMsg)}">${esc(s.cta)}</a></div>
</nav>
<main id="conteudo">
${blocks}
</main>
<footer class="site"><div class="wrap">
  <b>${esc(s.nome)}</b> · ${esc(s.endereco)}<br>
  ${esc(s.horario)} · ${esc(s.telefone)} · ${esc(s.instagram)}<br>
  <a href="../../modelos/">ver outros modelos</a><br>
  Demonstração. Nomes, depoimentos, endereços e preços são fictícios.
</div></footer>
<a class="wa-float" href="${wa(ctaMsg)}">WhatsApp</a>
<script>${runtime}</script>
</body>
</html>`;
}

function secHead(b) {
  if (!b.title && !b.kicker) return '';
  return `<div class="sec-h rise"><span class="kicker">${esc(b.kicker || '')}</span><h2>${b.title || ''}</h2>${b.lede ? `<p>${esc(b.lede)}</p>` : ''}</div>`;
}

function renderBlock(b, s) {
  switch (b.t) {
    case 'hero':
      return hero(b, s);
    case 'stack':
      return stack(b);
    case 'menu':
      return menu(b, s);
    case 'filter':
      return filter(b, s);
    case 'ba':
      return ba(b);
    case 'packs':
      return packs(b, s);
    case 'team':
      return team(b);
    case 'quotes':
      return quotes(b);
    case 'faq':
      return faq(b);
    case 'loc':
      return loc(b, s);
    case 'final':
      return final(b, s);
    case 'agenda':
      return agenda(b, s);
    case 'shop':
      return shop(b, s);
    case 'sim':
      return sim(b, s);
    case 'quiz':
      return quiz(b, s);
    case 'film':
      return film(b);
    case 'steps':
      return steps(b);
    case 'guarantee':
      return guarantee(b);
    case 'tabs':
      return tabs(b);
    default:
      return '';
  }
}

function hero(b, s) {
  const actions = `<div class="hero-actions">
      <a class="btn" href="${b.href || wa(b.msg)}">${esc(b.primary)}</a>
      ${b.secondary ? `<a class="btn ghost" href="${b.secondaryHref || (b.secondaryMsg ? wa(b.secondaryMsg) : '#conteudo')}">${esc(b.secondary)}</a>` : ''}
    </div>`;
  const stats = (b.stats || [])
    .map((st) => {
      const num = st.count
        ? `<b data-count="${esc(st.count)}"${st.suffix ? ` data-suffix="${esc(st.suffix)}"` : ''}${st.prefix ? ` data-prefix="${esc(st.prefix)}"` : ''}>${esc(st.v)}</b>`
        : `<b>${esc(st.v)}</b>`;
      return `<div>${num}<span>${esc(st.l)}</span></div>`;
    })
    .join('');
  if (b.kind === 'bleed') {
    return `<header class="hero hero-bleed" style="background-image:linear-gradient(transparent,rgba(0,0,0,.55)),url('${photo(b.photo, 1800, 1200)}')">
      <div class="wrap">
        <span class="kicker">${esc(b.kicker)}</span>
        <h1>${b.title}</h1>
        <p class="lede">${esc(b.sub)}</p>
        ${actions}
        <div class="stats">${stats}</div>
      </div>
    </header>`;
  }
  if (b.kind === 'panel') {
    return `<header class="hero"><div class="wrap hero-panel">
      <div>
        <span class="kicker">${esc(b.kicker)}</span>
        <h1>${b.title}</h1>
        <p class="lede">${esc(b.sub)}</p>
        ${actions}
        <div class="stats">${stats}</div>
      </div>
      <aside class="panel">
        ${b.panel || ''}
        <div class="hero-media" style="margin-top:12px">${img(b.photo, b.alt, 900, 700, true)}</div>
      </aside>
    </div></header>`;
  }
  return `<header class="hero"><div class="wrap hero-split">
    <div>
      <span class="kicker rise">${esc(b.kicker)}</span>
      <h1 class="rise">${b.title}</h1>
      <p class="lede rise">${esc(b.sub)}</p>
      ${actions}
      <div class="stats">${stats}</div>
    </div>
    <div class="hero-media rise" data-parallax="0.12">${img(b.photo, b.alt, 1000, 1200, true)}${b.cap ? `<span class="cap">${esc(b.cap)}</span>` : ''}</div>
  </div></header>`;
}

function stack(b) {
  const cards = b.steps
    .map(
      (st, i) => `<article class="stack-card" style="--i:${i}">
      ${st.photo ? img(st.photo, st.alt, 900, 700) : ''}
      <div><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(st.title)}</h3><p>${esc(st.text)}</p></div>
    </article>`
    )
    .join('');
  return `<section class="stack" id="${b.id || 'jornada'}"><div class="wrap">${secHead(b)}${cards}</div></section>`;
}

function menu(b, s) {
  const casa = s.nome;
  if (b.view === 'table') {
    const rows = b.items
      .map(
        (it) => `<tr>
        <td><b>${esc(it.nome)}</b><div style="color:var(--mut);font-size:14px">${esc(it.desc || '')}</div></td>
        <td>${esc(it.meta || '')}</td>
        <td><b>${esc(it.preco)}</b></td>
        <td><a href="${wa(it.msg || `Olá! Quero ${it.nome} na ${casa}.`)}">Pedir</a></td>
      </tr>`
      )
      .join('');
    return `<section id="${b.id || 'precos'}"><div class="wrap">${secHead(b)}
      <table class="menu-table"><thead><tr><th>Serviço</th><th>Tempo</th><th>Valor</th><th></th></tr></thead><tbody>${rows}</tbody></table>
    </div></section>`;
  }
  const view = b.view || (s.layout === 'editorial' ? 'rows' : 'cards');
  const articles = b.items
    .map((it) => {
      const link = `<a class="btn" href="${wa(it.msg || `Olá! Quero ${it.nome} na ${casa} (${it.preco}).`)}">${esc(it.cta || 'Quero esse')}</a>`;
      if (view === 'rows') {
        return `<article class="rise">
          <h3>${esc(it.nome)}</h3><span class="dots" aria-hidden="true"></span><b class="preco">${esc(it.preco)}</b>
          <p>${esc(it.desc || '')}${it.meta ? ` · ${esc(it.meta)}` : ''}</p>
          ${link}
        </article>`;
      }
      return `<article class="rise">${it.photo ? img(it.photo, it.alt || it.nome, 800, 600) : ''}<div class="pad"><h3>${esc(it.nome)}</h3><p>${esc(it.desc || '')}</p><b class="preco">${esc(it.preco)}</b>${link}</div></article>`;
    })
    .join('');
  const cls = view === 'rows' ? 'menu-rows' : view === 'snap' ? 'menu-snap' : 'menu-cards';
  return `<section id="${b.id || 'servicos'}"><div class="wrap">${secHead(b)}<div class="${cls}">${articles}</div></div></section>`;
}

function filter(b, s) {
  const cats = [{ id: 'all', nome: 'Tudo' }, ...(b.cats || [])];
  const chips = cats
    .map(
      (c, i) =>
        `<button type="button" data-cat="${esc(c.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(c.nome)}</button>`
    )
    .join('');
  const view = b.view || 'cards';
  const items = b.items
    .map((it) => {
      const link = `<a class="btn" href="${wa(it.msg || `Olá! Quero ${it.nome} na ${s.nome} (${it.preco}).`)}">Agendar</a>`;
      if (view === 'rows') {
        return `<article data-item="${esc(it.cat)}"><h3>${esc(it.nome)}</h3><span class="dots"></span><b class="preco">${esc(it.preco)}</b><p>${esc(it.desc || '')} · ${esc(it.meta || '')}</p>${link}</article>`;
      }
      return `<article data-item="${esc(it.cat)}" class="rise">${it.photo ? img(it.photo, it.alt || it.nome, 800, 640) : ''}<div class="pad"><h3>${esc(it.nome)}</h3><p>${esc(it.desc || '')}</p><b>${esc(it.preco)}</b> ${it.meta ? `<small>${esc(it.meta)}</small>` : ''}${link}</div></article>`;
    })
    .join('');
  const cls = view === 'rows' ? 'menu-rows' : view === 'snap' ? 'menu-snap' : 'menu-cards';
  return `<section id="${b.id || 'carta'}" data-filter><div class="wrap">${secHead(b)}<div class="chips">${chips}</div><div class="${cls}">${items}</div></div></section>`;
}

function ba(b) {
  return `<section id="${b.id || 'resultado'}"><div class="wrap">${secHead(b)}
    <div class="ba" data-ba>
      ${img(b.depois, b.altDepois || 'Referência do resultado', 1400, 900)}
      <div class="ba-before">${img(b.antes, b.altAntes || 'Referência de antes do cuidado', 1400, 900)}</div>
      <span class="ba-tag ba-tag-a">Antes</span>
      <span class="ba-tag ba-tag-d">Depois</span>
      <input type="range" min="0" max="100" value="54" aria-label="Arraste para comparar antes e depois">
    </div>
    <p class="ba-note">${esc(b.note || 'Fotos de referência para você imaginar o resultado. Não são de uma cliente real desta casa.')}</p>
  </div></section>`;
}

function packs(b, s) {
  const cards = b.items
    .map(
      (p) => `<article class="pack rise${p.best ? ' best' : ''}">
      ${p.best ? '<span class="tag">Mais pedido</span>' : '<span class="tag">Pacote</span>'}
      <h3>${esc(p.nome)}</h3>
      <div class="valor">${esc(p.preco)}</div>
      <p>${esc(p.desc || '')}</p>
      <ul>${(p.itens || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <a class="btn" href="${wa(p.msg || `Olá! Quero o pacote ${p.nome} da ${s.nome} (${p.preco}).`)}">${esc(p.cta || 'Quero esse')}</a>
    </article>`
    )
    .join('');
  return `<section id="${b.id || 'pacotes'}"><div class="wrap">${secHead(b)}<div class="packs">${cards}</div></div></section>`;
}

function team(b) {
  const people = b.people
    .map(
      (p) => `<article class="member rise">${img(p.photo, p.alt || p.nome, 300, 300)}<div><b>${esc(p.nome)}</b><span>${esc(p.func)}</span><span>${esc(p.esp || '')}</span></div></article>`
    )
    .join('');
  return `<section id="${b.id || 'equipe'}"><div class="wrap">${secHead(b)}<div class="team">${people}</div></div></section>`;
}

function quotes(b) {
  const cls = b.view === 'cards' ? 'quotes cards' : 'quotes';
  const items = b.items
    .map(
      (q) => `<blockquote class="quote rise"><div class="stars" aria-label="${q.nota || 5} de 5">${'★'.repeat(q.nota || 5)}</div><p>“${esc(q.texto)}”</p><footer><b>${esc(q.nome)}</b> · ${esc(q.papel)}</footer></blockquote>`
    )
    .join('');
  return `<section id="${b.id || 'clientes'}"><div class="wrap">${secHead(b)}<div class="${cls}">${items}</div></div></section>`;
}

function faq(b) {
  const items = b.items
    .map(
      (f) => `<details class="rise"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
    )
    .join('');
  return `<section id="${b.id || 'duvidas'}"><div class="wrap">${secHead(b)}<div class="faq">${items}</div></div></section>`;
}

function loc(b, s) {
  const q = encodeURIComponent(b.endereco || s.endereco);
  return `<section id="${b.id || 'onde'}"><div class="wrap loc">
    <div class="rise">${secHead(b)}
      <p><b>${esc(b.endereco || s.endereco)}</b></p>
      <p>${esc(b.horario || s.horario)}</p>
      <p style="margin-top:12px"><a class="btn" href="${wa(b.msg || `Olá! Quero ir na ${s.nome}.`)}">Chamar no WhatsApp</a></p>
    </div>
    <iframe title="Mapa de ${esc(s.nome)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=${q}&z=16&output=embed"></iframe>
  </div></section>`;
}

function final(b, s) {
  return `<section id="${b.id || 'fechar'}"><div class="wrap"><div class="final rise">
    <span class="kicker">${esc(b.kicker || 'Próximo passo')}</span>
    <h2>${b.title}</h2>
    <p>${esc(b.lede || '')}</p>
    <p>${esc(s.endereco)} · ${esc(s.horario)}</p>
    <a class="btn" href="${wa(b.msg || s.ctaMsg)}">${esc(b.cta || s.cta)}</a>
  </div></div></section>`;
}

function agenda(b, s) {
  const servs = b.servicos
    .map(
      (sv, i) =>
        `<button type="button" data-ag-servico data-nome="${esc(sv.nome)}" data-preco="${esc(sv.preco)}" data-dur="${esc(sv.dur || '')}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(sv.nome)}<small style="display:block;font-weight:500;opacity:.75">${esc(sv.preco)} · ${esc(sv.dur || '')}</small></button>`
    )
    .join('');
  return `<section id="${b.id || 'agendar'}"><div class="wrap">${secHead(b)}
    <div class="agenda" data-agenda data-wa="${WHATSAPP}" data-nome="${esc(s.nome)}" data-horarios="${esc(JSON.stringify(b.horarios))}" data-fechado="${esc(b.fechado || '0')}">
      <div class="ag-serv">${servs}</div>
      <div class="ag-dias" data-ag-dias aria-label="Dias"></div>
      <div class="ag-horas" data-ag-horas aria-label="Horários"></div>
      <p class="ag-resumo" data-ag-resumo>Escolha o serviço, o dia e o horário.</p>
      <a class="btn is-off" data-ag-cta href="#" aria-disabled="true">Confirmar no WhatsApp</a>
      ${b.politica ? `<ul class="guarantee" style="margin-top:8px">${b.politica.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>` : ''}
    </div>
  </div></section>`;
}

function shop(b, s) {
  const cats = [{ id: 'all', nome: 'Tudo' }, ...(b.cats || [])];
  const chips = cats
    .map(
      (c, i) =>
        `<button type="button" data-cat="${esc(c.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}">${esc(c.nome)}</button>`
    )
    .join('');
  const cards = b.products
    .map(
      (p) => `<article class="pcard" data-item="${esc(p.cat)}">
      ${img(p.photo, p.alt || p.nome, 700, 560)}
      <div class="pad">
        ${p.badge ? `<small class="kicker">${esc(p.badge)}</small>` : ''}
        <h3>${esc(p.nome)}</h3>
        <p style="color:var(--mut);font-size:13.5px">${esc(p.desc || '')}</p>
        <b class="preco">${esc(p.preco)}</b>
        <button type="button" data-add data-id="${esc(p.id)}" data-nome="${esc(p.nome)}" data-preco="${p.precoNum}">Colocar na sacola</button>
      </div>
    </article>`
    )
    .join('');
  const config = b.config ? configHTML(b.config) : '';
  return `<section id="${b.id || 'catalogo'}"><div class="wrap" data-shop data-filter data-wa="${WHATSAPP}" data-nome="${esc(s.nome)}">
    ${secHead(b)}
    ${config}
    <div class="chips">${chips}</div>
    <div class="shop-grid${b.cols === 4 ? ' four' : ''}">${cards}</div>
    <button type="button" class="bag-fab" data-bag-open hidden>Sacola <span data-bag-count>0</span></button>
    <div class="bag" data-bag hidden>
      <div class="bag-panel" role="dialog" aria-label="Sacola">
        <header><b>Sua sacola</b><button type="button" data-bag-close aria-label="Fechar">×</button></header>
        <div data-bag-list></div>
        <footer>
          <div>Total <b data-bag-total>R$ 0</b></div>
          <a class="btn" data-bag-go href="#">Pedir no WhatsApp</a>
        </footer>
      </div>
    </div>
  </div></section>`;
}

function configHTML(c) {
  const groups = c.groups
    .map((g) => {
      const btns = g.vals
        .map((v) => `<button type="button" data-val="${esc(v)}">${esc(v)}</button>`)
        .join('');
      return `<div data-config-group data-key="${esc(g.key)}"><h3>${esc(g.key)}</h3><div class="opts">${btns}</div></div>`;
    })
    .join('');
  return `<div class="sim" data-config data-base="${esc(c.baseName)}" style="margin-bottom:18px">
    ${groups}
    <p>Você está montando: <b data-config-label></b></p>
    <button type="button" class="btn" data-config-add data-add data-id="config" data-nome="${esc(c.baseName)}" data-preco="${c.precoNum}">${esc(c.cta || 'Colocar esta versão na sacola')} · ${esc(c.preco)}</button>
  </div>`;
}

function sim(b, s) {
  const steps = b.steps
    .map((step) => {
      const opts = step.opcoes
        .map(
          (o, i) =>
            `<button type="button" data-label="${esc(o.label)}" data-fator="${o.fator ?? 1}" data-soma="${o.soma ?? 0}" aria-pressed="${i === 0 ? 'true' : 'false'}"><b>${esc(o.label)}</b>${o.desc ? `<small style="display:block;font-weight:500;color:var(--mut)">${esc(o.desc)}</small>` : ''}</button>`
        )
        .join('');
      return `<div class="sim-step" data-sim-step data-titulo="${esc(step.titulo)}"><h3>${esc(step.titulo)}</h3><p style="color:var(--mut)">${esc(step.ajuda || '')}</p><div class="opts">${opts}</div></div>`;
    })
    .join('');
  return `<section id="${b.id || 'orcamento'}"><div class="wrap">${secHead(b)}
    <div class="sim" data-sim data-base="${b.base}" data-wa="${WHATSAPP}" data-nome="${esc(s.nome)}">
      ${steps}
      <div class="sim-box">
        <span>Estimativa</span>
        <output data-sim-preco>R$ 0</output>
        <small data-sim-unit></small>
        <a class="btn" data-sim-cta href="#">Receber este orçamento no WhatsApp</a>
        <small>Valor de referência para a conversa. O fechado sai depois da arte ou da medida.</small>
      </div>
    </div>
  </div></section>`;
}

function quiz(b, s) {
  const steps = b.steps
    .map(
      (step, i) => `<div class="quiz-step" data-quiz-step data-q="${esc(step.q)}" ${i ? 'hidden' : ''}>
      <h3>${esc(step.q)}</h3>
      ${step.choices
        .map(
          (c) =>
            `<button type="button" data-quiz-choice data-key="${esc(c.key)}" data-label="${esc(c.label)}">${esc(c.label)}</button>`
        )
        .join('')}
    </div>`
    )
    .join('');
  const results = Object.entries(b.results)
    .map(
      ([key, r]) => `<template data-result="${esc(key)}"><h3>${esc(r.title)}</h3><p>${esc(r.text)}</p><a class="btn" data-quiz-go href="#">${esc(r.cta || 'Seguir no WhatsApp')}</a></template>`
    )
    .join('');
  return `<section id="${b.id || 'quiz'}"><div class="wrap">${secHead(b)}
    <div data-quiz data-wa="${WHATSAPP}" data-nome="${esc(s.nome)}">
      ${steps}
      <div class="quiz-result" data-quiz-result hidden></div>
      ${results}
    </div>
  </div></section>`;
}

function film(b) {
  const figs = b.items
    .map(
      (f) => `<figure>${img(f.photo, f.alt, 900, 700)}<figcaption>${esc(f.alt)}</figcaption></figure>`
    )
    .join('');
  return `<section id="${b.id || 'fotos'}"><div class="wrap">${secHead(b)}
    <div class="film" data-carousel>
      <div class="track">${figs}</div>
      <div class="film-nav"><button type="button" data-prev aria-label="Anterior">←</button><button type="button" data-next aria-label="Próxima">→</button></div>
    </div>
  </div></section>`;
}

function steps(b) {
  return `<section id="${b.id || 'como'}"><div class="wrap">${secHead(b)}<ol class="steps">${b.items
    .map((it) => `<li class="rise"><b>${esc(it.title)}</b><div style="color:var(--mut)">${esc(it.text)}</div></li>`)
    .join('')}</ol></div></section>`;
}

function guarantee(b) {
  return `<section id="${b.id || 'garantia'}"><div class="wrap">${secHead(b)}<div class="guarantee">${b.items
    .map((it) => `<article class="rise"><h3>${esc(it.title)}</h3><p>${esc(it.text)}</p></article>`)
    .join('')}</div></div></section>`;
}

function tabs(b) {
  const btns = b.tabs
    .map(
      (t, i) =>
        `<button type="button" role="tab" data-tab="${esc(t.id)}" aria-selected="${i === 0 ? 'true' : 'false'}">${esc(t.nome)}</button>`
    )
    .join('');
  const panels = b.tabs
    .map((t, i) => {
      const stepsHtml = (t.passos || [])
        .map((p, n) => `<div><b>${String(n + 1).padStart(2, '0')}</b><div><strong>${esc(p.title)}</strong><div style="color:var(--mut)">${esc(p.text)}</div></div></div>`)
        .join('');
      return `<div role="tabpanel" data-panel="${esc(t.id)}" ${i ? 'hidden' : ''}>
        <p class="lede" style="margin:8px 0 12px">${esc(t.lede || '')}</p>
        <div class="proto">${stepsHtml}</div>
        ${t.photo ? `<div style="margin-top:14px">${img(t.photo, t.alt || t.nome, 1200, 700)}</div>` : ''}
      </div>`;
    })
    .join('');
  return `<section id="${b.id || 'protocolos'}"><div class="wrap" data-tabs>${secHead(b)}<div class="tablist" role="tablist">${btns}</div>${panels}</div></section>`;
}
