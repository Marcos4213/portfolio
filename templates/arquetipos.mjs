/* ============================================================
   arquetipos.mjs — HTML dos 4 layouts de página
   loja · agenda · orcamento · servicos
   ============================================================ */
import { fotoUrl } from './fotos.js';
import { fotoProduto } from './produtos.js';

const esc = (s = '') =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const wa = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const foto = (fotos, i, w = 900, h = 700) =>
  fotos?.length ? fotoUrl(fotos[i % fotos.length][0], w, h) : '';
const fotoAlt = (fotos, i, fb = '') => (fotos?.length ? fotos[i % fotos.length][1] : fb);
const brl = (n) =>
  'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: 0 });
const num = (s) => Number(String(s).replace(/[^\d,]/g, '').replace(',', '.')) || 0;

const statsHTML = (v, base = 180) =>
  (v.hero.stats || [])
    .map((s, i) => {
      const numerico = /^[\d.,]+$/.test(s.valor);
      const val = numerico
        ? `<b data-count="${s.valor.replace(',', '.')}">${esc(s.valor)}</b>`
        : `<b>${esc(s.valor)}</b>`;
      return `<div class="hp reveal" style="--d:${base + i * 90}ms">${val}<span>${esc(s.label)}</span></div>`;
    })
    .join('');

/* ============================================================
   HERO
   ============================================================ */
export function heroArq(v, fotos, nicho) {
  const a = v.arquetipo || 'servicos';
  if (a === 'loja') return heroLoja(v, fotos, nicho);
  if (a === 'agenda') return heroAgenda(v, fotos);
  if (a === 'orcamento') return heroOrcamento(v, fotos);
  return heroServicos(v, fotos);
}

function heroServicos(v, fotos) {
  const cta = wa(v.contato.whatsapp, `Olá! Vi o site da ${v.nome} e quero ${(v.hero.ctaPrimario || 'agendar').toLowerCase()}.`);
  return `
<header class="hero">
  <span class="hero-blob b1 parallax" data-parallax="0.16" aria-hidden="true"></span>
  <span class="hero-blob b2 parallax" data-parallax="-0.1" aria-hidden="true"></span>
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow reveal"><i></i>${esc(v.hero.eyebrow)}</span>
      <h1 class="reveal" style="--d:60ms">${v.hero.titulo}</h1>
      <p class="sub reveal" style="--d:120ms">${esc(v.hero.sub)}</p>
      <div class="hero-ctas reveal" style="--d:160ms">
        <a class="btn btn-p" href="${cta}" target="_blank" rel="noopener">${esc(v.hero.ctaPrimario)} <span class="arr">↗</span></a>
        <a class="btn btn-g" href="#precos">${esc(v.hero.ctaSecundario)}</a>
      </div>
      <div class="hero-proof">${statsHTML(v)}</div>
    </div>
    <div class="hero-shot reveal" data-tilt style="--d:220ms">
      <div class="core">
        <img src="${foto(fotos, 0, 880, 680)}" alt="${esc(fotoAlt(fotos, 0, v.nome))}" fetchpriority="high" decoding="async">
        <div class="cap"><span>${esc(v.bairro)} · ${esc(v.cidade)}</span><span class="live">● no ar</span></div>
      </div>
    </div>
  </div>
</header>`;
}

function heroLoja(v, fotos, nicho) {
  const b = v.loja?.banner || {};
  const produtos = v.loja?.produtos || [];
  const cta = wa(v.contato.whatsapp, `Olá! Vi a loja da ${v.nome} e quero saber mais.`);
  const conta = (id) => produtos.filter((p) => p.cat === id).length;
  return `
<header class="hero hero-loja">
  <span class="hero-blob b1 parallax" data-parallax="0.14" aria-hidden="true"></span>
  <div class="wrap">
    <div class="hl-grid">
      <div>
        <span class="eyebrow reveal"><i></i>${esc(v.hero.eyebrow)}</span>
        <h1 class="reveal" style="--d:60ms">${v.hero.titulo}</h1>
        <p class="sub reveal" style="--d:120ms">${esc(v.hero.sub)}</p>
        <div class="hero-ctas reveal" style="--d:160ms">
          <a class="btn btn-p" href="#catalogo">${esc(b.cta || v.hero.ctaPrimario)} <span class="arr">↗</span></a>
          <a class="btn btn-g" href="${cta}" target="_blank" rel="noopener">Falar com a loja</a>
        </div>
        <div class="hero-proof">${statsHTML(v)}</div>
      </div>
      <div class="hl-shot reveal" style="--d:220ms">
        <img src="${foto(fotos, 0, 900, 700)}" alt="${esc(fotoAlt(fotos, 0, v.nome))}" fetchpriority="high" decoding="async">
        ${b.selo ? `<span class="hl-tag">${esc(b.selo)}</span>` : ''}
        <div class="hl-badge">
          <b>${esc(b.titulo || 'Frete grátis na cidade')}</b>
          <span>${esc(b.sub || 'Peça pelo WhatsApp em 1 minuto')}</span>
        </div>
      </div>
    </div>
  </div>
</header>
<div class="catbar"><div class="wrap">
  <button class="cat" type="button" data-cat="all" aria-pressed="true">Tudo <small>${produtos.length}</small></button>
  ${(v.loja?.categorias || [])
    .map(
      (c) =>
        `<button class="cat" type="button" data-cat="${esc(c.id)}" aria-pressed="false">${c.icone || ''} ${esc(c.nome)} <small>${conta(c.id)}</small></button>`
    )
    .join('')}
</div></div>`;
}

function heroAgenda(v, fotos) {
  const horarios = v.agenda?.horarios || [];
  const proximo = horarios[0] || '09:00';
  const cta = wa(v.contato.whatsapp, `Olá! Quero agendar na ${v.nome}.`);
  const mini = Array.from({ length: 7 }, (_, i) => {
    const cheio = i === 2 || i === 5;
    return `<div class="${i === 0 ? 'on' : cheio ? 'full' : ''}">${i + 1}</div>`;
  }).join('');
  return `
<header class="hero hero-agenda">
  <span class="hero-blob b1 parallax" data-parallax="0.14" aria-hidden="true"></span>
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow reveal"><i></i>${esc(v.hero.eyebrow)}</span>
      <h1 class="reveal" style="--d:60ms">${v.hero.titulo}</h1>
      <p class="sub reveal" style="--d:120ms">${esc(v.hero.sub)}</p>
      <div class="hero-ctas reveal" style="--d:160ms">
        <a class="btn btn-p" href="#agendar">Escolher horário <span class="arr">↗</span></a>
        <a class="btn btn-g" href="${cta}" target="_blank" rel="noopener">Chamar no WhatsApp</a>
      </div>
      <div class="hero-proof">${statsHTML(v)}</div>
    </div>
    <div class="ag-card reveal" style="--d:200ms">
      <div class="top"><span class="dot-live"></span><b>Agenda de hoje</b></div>
      <div class="next">
        <b>${esc(proximo)}</b>
        <span>próximo horário livre</span>
      </div>
      <div class="mini">${mini}</div>
      <p style="font-size:12px;color:#9FAAC7;margin-top:12px">Terça a sábado · confirmação na hora</p>
    </div>
  </div>
</header>`;
}

function heroOrcamento(v, fotos) {
  const o = v.orcamento || {};
  const base = Number(o.base) || 280;
  const barras = Array.from({ length: 7 }, (_, i) => `<i style="height:${28 + i * 9}%"></i>`).join('');
  const cta = wa(v.contato.whatsapp, `Olá! Quero um orçamento na ${v.nome}.`);
  return `
<header class="hero hero-orc">
  <span class="hero-blob b1 parallax" data-parallax="0.14" aria-hidden="true"></span>
  <div class="wrap hero-grid">
    <div>
      <span class="eyebrow reveal"><i></i>${esc(v.hero.eyebrow)}</span>
      <h1 class="reveal" style="--d:60ms">${v.hero.titulo}</h1>
      <p class="sub reveal" style="--d:120ms">${esc(v.hero.sub)}</p>
      <div class="hero-ctas reveal" style="--d:160ms">
        <a class="btn btn-p" href="#orcamento">Montar orçamento <span class="arr">↗</span></a>
        <a class="btn btn-g" href="${cta}" target="_blank" rel="noopener">Falar com vendas</a>
      </div>
      <div class="hero-proof">${statsHTML(v)}</div>
    </div>
    <div class="orc-mini reveal" style="--d:200ms">
      <span class="k">Estimativa na hora</span>
      <div class="v">${brl(base)} <small>a partir de</small></div>
      <p style="font-size:12.5px;color:#9FAAC7">Ajuste produto, tiragem e acabamento no simulador.</p>
      <div class="bars">${barras}</div>
    </div>
  </div>
</header>`;
}

/* ============================================================
   SEÇÕES
   ============================================================ */
export function secoesArq(v, fotos, nicho) {
  const a = v.arquetipo || 'servicos';
  if (a === 'loja') return secoesLoja(v, fotos, nicho);
  if (a === 'agenda') return secoesAgenda(v, fotos);
  if (a === 'orcamento') return secoesOrcamento(v, fotos);
  return secoesServicos(v, fotos);
}

function secoesLoja(v, fotos, nicho) {
  const l = v.loja || {};
  const produtos = (l.produtos || []).slice(0, 12);
  const usado = {};
  const imagemDe = (p) => {
    const key = `${nicho}/${v.slug}/${p.cat}`;
    const i = (usado[key] = (usado[key] ?? -1) + 1);
    const id = fotoProduto(nicho, v.slug, p.cat, i);
    return id ? fotoUrl(id, 620, 620) : foto(fotos, i + 1, 620, 620);
  };
  const cards = produtos
    .map((p, i) => {
      const preco = num(p.preco);
      return `
      <article class="prod reveal" data-cat="${esc(p.cat)}" style="--d:${(i % 4) * 60}ms">
        <div class="pimg">
          <img src="${imagemDe(p)}" alt="${esc(p.nome)}" loading="lazy" decoding="async">
          ${p.badge ? `<span class="pbadge${String(p.badge).includes('%') ? ' off' : ''}">${esc(p.badge)}</span>` : ''}
        </div>
        <div class="pbody">
          <span class="pcat">${esc(p.cat)}</span>
          <h3>${esc(p.nome)}</h3>
          <p>${esc(p.desc)}</p>
          <div class="prow">
            <div class="price">${p.de ? `<s>${esc(p.de)}</s>` : ''}<b>${esc(p.preco)}</b></div>
            <button class="add" type="button" data-nome="${esc(p.nome)}" data-preco="${preco}">Adicionar</button>
          </div>
        </div>
      </article>`;
    })
    .join('');

  const benes = (l.beneficios || [])
    .map(
      (b) => `
      <div class="bene reveal">
        <span class="bi">${b.icone || '✓'}</span>
        <div><b>${esc(b.titulo)}</b><span>${esc(b.desc)}</span></div>
      </div>`
    )
    .join('');

  const col = l.colecao
    ? `
  <div class="colecao reveal">
    <img src="${foto(fotos, 3, 1100, 500)}" alt="${esc(fotoAlt(fotos, 3, l.colecao.titulo))}" loading="lazy" decoding="async">
    <div class="cc">
      <h3>${esc(l.colecao.titulo)}</h3>
      <p>${esc(l.colecao.sub)}</p>
      <a class="btn btn-p" href="${wa(v.contato.whatsapp, `Olá! Quero o ${l.colecao.titulo} da ${v.nome}.`)}" target="_blank" rel="noopener">${esc(l.colecao.cta)} <span class="arr">↗</span></a>
    </div>
  </div>`
    : '';

  return `
  <section class="sec" id="catalogo">
    <div class="shop-head">
      <div>
        <span class="kicker reveal">Catálogo</span>
        <h2 class="reveal">Escolha, adicione e feche no WhatsApp.</h2>
      </div>
      <span class="shop-count" data-count-itens>${produtos.length} itens</span>
    </div>
    <div class="shop-grid" data-shop data-wa="${esc(v.contato.whatsapp)}" data-nome="${esc(v.nome)}">${cards}
    </div>
    ${col}
    <div class="benes" data-stagger="80">${benes}
    </div>
  </section>`;
}

function secoesAgenda(v, fotos) {
  const a = v.agenda || {};
  const servicos = a.servicos || [];
  const profs = a.profissionais || [];

  const svc = servicos
    .map(
      (s) => `
      <button class="svc" type="button" aria-pressed="false" data-nome="${esc(s.nome)}" data-dur="${esc(s.dur)}" data-preco="${esc(s.preco)}">
        <span><b>${esc(s.nome)}</b><span>${esc(s.dur)}</span></span>
        <span class="p">${esc(s.preco)}</span>
      </button>`
    )
    .join('');

  const pessoas = profs
    .map(
      (p) => `
      <div class="member reveal">
        <div class="avatar">${esc((p.nome || '?').trim()[0])}</div>
        <div><b>${esc(p.nome)}</b><span>${esc(p.func)}${p.dias ? ` · ${esc(p.dias)}` : ''}</span></div>
      </div>`
    )
    .join('');

  const politica = (a.politica || [])
    .map((p) => `<div class="pol reveal"><b>•</b><span>${esc(p)}</span></div>`)
    .join('');

  return `
  <section class="sec" id="agendar">
    <span class="kicker reveal">Agendamento</span>
    <h2 class="reveal">Monte seu horário em 20 segundos.</h2>
    <p class="lede reveal">Escolha o serviço, o dia e a hora. O botão abre o WhatsApp com tudo preenchido.</p>

    <div class="agenda-wrap" data-agenda data-wa="${esc(v.contato.whatsapp)}" data-nome="${esc(v.nome)}" data-horarios='${esc(JSON.stringify(a.horarios || []))}'>
      <div class="ag-steps">
        <div class="ag-step reveal">
          <h3><i>1</i> Escolha o serviço</h3>
          <div class="svc-chips">${svc}</div>
        </div>
        <div class="ag-step reveal">
          <h3><i>2</i> Escolha o dia</h3>
          <div class="dias" data-dias></div>
        </div>
        <div class="ag-step reveal">
          <h3><i>3</i> Escolha o horário</h3>
          <div class="horas" data-horas></div>
        </div>
      </div>
      <aside class="ag-resumo reveal">
        <span class="k">Seu horário</span>
        <p data-resumo>Escolha o serviço, o dia e o horário. Leva 20 segundos.</p>
        <a class="btn btn-p dis" data-cta href="${wa(v.contato.whatsapp, `Olá! Quero agendar na ${v.nome}.`)}" target="_blank" rel="noopener">Confirmar no WhatsApp <span class="arr">↗</span></a>
        <small style="font-size:11.5px;color:#8FA0C4;text-align:center">Sem cadastro. Resposta em minutos.</small>
      </aside>
    </div>

    <div class="politica" data-stagger="70">${politica}
    </div>
  </section>

  <section class="sec" id="equipe">
    <span class="kicker reveal">Quem atende</span>
    <h2 class="reveal">Gente que você conhece pelo nome.</h2>
    <div class="team" data-stagger="80">${pessoas}
    </div>
  </section>`;
}

function secoesOrcamento(v, fotos) {
  const o = v.orcamento || {};
  const etapas = o.etapas || [];
  const faixas = o.faixas || [];

  const passos = etapas
    .map(
      (e, i) => `
      <div class="ostep reveal" data-step="${i}" data-titulo="${esc(e.titulo)}">
        <h3><i>${i + 1}</i> ${esc(e.titulo)}</h3>
        <p class="help">${esc(e.ajuda)}</p>
        <div class="opts">
          ${(e.opcoes || [])
            .map(
              (op) => `
            <button class="opt" type="button" aria-pressed="false" data-label="${esc(op.label)}" data-fator="${op.fator ?? 1}">
              <span class="radio"></span>
              <span><b>${esc(op.label)}</b><span>${esc(op.desc)}</span></span>
            </button>`
            )
            .join('')}
        </div>
      </div>`
    )
    .join('');

  const barras = faixas
    .map(
      (f) => `
      <div class="obar" data-preco="${f.preco}" data-qtd="${esc(f.qtd)}">
        <span>${esc(f.qtd)}</span>
        <span class="track"><span class="fill"></span></span>
        <b>${brl(f.preco)}</b>
      </div>`
    )
    .join('');

  const port = (o.portifolio || [])
    .map(
      (p, i) => `
      <div class="pitem reveal">
        <img src="${foto(fotos, i, 600, 450)}" alt="${esc(fotoAlt(fotos, i, p.titulo))}" loading="lazy" decoding="async">
        <div class="pc"><b>${esc(p.titulo)}</b><span>${esc(p.desc)}</span></div>
      </div>`
    )
    .join('');

  return `
  <section class="sec" id="orcamento">
    <span class="kicker reveal">Simulador</span>
    <h2 class="reveal">Monte o orçamento e veja o preço mudar.</h2>
    <p class="lede reveal">Três escolhas. O valor e o prazo atualizam na hora — sem esperar retorno de vendedor.</p>

    <div class="orc-wrap" data-orc data-wa="${esc(v.contato.whatsapp)}" data-nome="${esc(v.nome)}" data-base="${Number(o.base) || 280}">
      <div class="orc-steps">${passos}
      </div>
      <aside class="orc-panel reveal">
        <span class="k">Estimativa</span>
        <div class="orc-price" data-price>${brl(Number(o.base) || 280)}<small>estimativa para a tiragem escolhida</small></div>
        <p class="orc-prazo" data-prazo>Prazo médio: 3 a 5 dias úteis</p>
        <div class="orc-bars">${barras}
        </div>
        <a class="btn btn-p" data-cta href="${wa(v.contato.whatsapp, `Olá! Quero um orçamento na ${v.nome}.`)}" target="_blank" rel="noopener">Pedir orçamento <span class="arr">↗</span></a>
        <small>Sem compromisso · resposta em até 1h no horário comercial</small>
      </aside>
    </div>

    ${(o.diferenciais || []).length ? `<div class="benes" data-stagger="70">${o.diferenciais
      .map((d) => `<div class="bene reveal"><span class="bi">✓</span><div><b>${esc(d)}</b></div></div>`)
      .join('')}
    </div>` : ''}

    ${port ? `<h3 class="reveal" style="margin-top:46px;font-size:clamp(20px,3vw,26px);color:#0B1230">Trabalhos que saíram daqui</h3>
    <div class="portifolio">${port}
    </div>` : ''}
  </section>`;
}

function secoesServicos(v, fotos) {
  const s = v.servicosPagina || {};
  const tabela = s.tabela || [];
  const combos = s.combos || [];
  const equipe = s.equipe || [];
  const ad = s.antesDepois || [];

  const linhas = tabela
    .map(
      (t) => `
      <div class="trow reveal">
        <div class="tn"><b>${esc(t.nome)}</b><span>${esc(t.desc)}</span></div>
        <div class="td">${esc(t.dur)}</div>
        <div class="tp">${esc(t.preco)}</div>
      </div>`
    )
    .join('');

  const cards = combos
    .map(
      (c) => `
      <article class="combo reveal">
        <h3>${esc(c.nome)}</h3>
        <div class="v">${esc(c.preco)}</div>
        <ul>${(c.itens || []).map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
        <a href="${wa(v.contato.whatsapp, `Olá! Quero o ${c.nome} da ${v.nome}.`)}" target="_blank" rel="noopener">Quero esse</a>
      </article>`
    )
    .join('');

  const pessoas = equipe
    .map(
      (p) => `
      <div class="member reveal">
        <div class="avatar">${esc((p.nome || '?').trim()[0])}</div>
        <div><b>${esc(p.nome)}</b><span>${esc(p.func)}${p.esp ? ` · ${esc(p.esp)}` : ''}${p.dias ? ` · ${esc(p.dias)}` : ''}</span></div>
      </div>`
    )
    .join('');

  const pares = ad
    .map(
      (p, i) => `
      <div class="ad reveal">
        <div class="pair">
          <figure class="before"><img src="${foto(fotos, i, 520, 520)}" alt="Antes: ${esc(p.titulo)}" loading="lazy" decoding="async"><figcaption>Antes</figcaption></figure>
          <figure><img src="${foto(fotos, i, 520, 520)}" alt="Depois: ${esc(p.titulo)}" loading="lazy" decoding="async"><figcaption>Depois</figcaption></figure>
        </div>
        <div class="cap">${esc(p.titulo)}</div>
      </div>`
    )
    .join('');

  return `
  <section class="sec" id="precos">
    <span class="kicker reveal">Preços</span>
    <h2 class="reveal">Tabela aberta, sem "a partir de".</h2>
    <p class="lede reveal">O valor que você vê é o valor que você paga. Duração real de cada serviço.</p>
    <div class="tabela reveal">
      <div class="trow head"><div>Serviço</div><div class="td">Duração</div><div class="tp">Valor</div></div>
      ${linhas}
    </div>
    ${combos.length ? `<div class="combos" data-stagger="90">${cards}
    </div>` : ''}
  </section>

  ${pessoas ? `<section class="sec" id="equipe">
    <span class="kicker reveal">Equipe</span>
    <h2 class="reveal">Quem vai cuidar de você.</h2>
    <div class="team" data-stagger="80">${pessoas}
    </div>
  </section>` : ''}

  ${pares ? `<section class="sec" id="resultados">
    <span class="kicker reveal">Resultados</span>
    <h2 class="reveal">Antes e depois, sem filtro.</h2>
    <div class="antesdepois" data-stagger="80">${pares}
    </div>
  </section>` : ''}`;
}

/* ============================================================
   EXTRAS (fora do fluxo de seções)
   ============================================================ */
export function extrasArq(v) {
  if ((v.arquetipo || '') !== 'loja') return '';
  return `
<button class="cart-fab" type="button" aria-label="Abrir sacola">
  Sacola <span class="n">0</span>
</button>
<aside class="cart-panel" aria-label="Sacola de compras">
  <div class="ch"><b>Sua sacola</b><button class="x" type="button" aria-label="Fechar">✕</button></div>
  <div class="cart-items"><p class="cart-empty">Sua sacola está vazia.<br>Toque em "Adicionar" em qualquer produto.</p></div>
  <div class="cart-foot">
    <div class="tot"><span>Total</span><b data-total>R$ 0</b></div>
    <a class="go" href="${wa(v.contato.whatsapp, `Olá! Quero fechar um pedido na ${v.nome}.`)}" target="_blank" rel="noopener">Fechar pedido no WhatsApp</a>
  </div>
</aside>`;
}
