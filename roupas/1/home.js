import { LOJA, PRODUTOS, LOOKS, QUIZ, DEPOIMENTOS, EQUIPE, FAQ } from './dados.js';
import { boot, iniciarLoja, bindDrawer, cardHTML, brl, wa, $, $$, toast, estoqueDe } from '../_kit/loja.js';
import { imgTag, esc, mensagemProduto } from '../_kit/kit.js';

const api = iniciarLoja(LOJA, PRODUTOS);
bindDrawer();
const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));

/* Lookbook pinado */
const vis = document.getElementById('look-vis');
const copy = document.getElementById('look-copy');
if (vis && copy) {
  vis.innerHTML = LOOKS.map((l, i) => imgTag(l.foto, l.titulo, '(min-width:900px) 46vw, 100vw', `class="${i === 0 ? 'is-on' : ''}" data-look-img="${i}"`)).join('');
  const paint = (i) => {
    const l = LOOKS[i];
    $$('[data-look-img]', vis).forEach((im, k) => im.classList.toggle('is-on', k === i));
    const pecas = l.pecas.map((id) => mapa[id]).filter(Boolean);
    const total = pecas.reduce((s, p) => s + p.preco, 0);
    copy.innerHTML = `
      <p class="eyebrow">Look ${i + 1} de ${LOOKS.length}</p>
      <h3 class="display">${esc(l.titulo)}</h3>
      <p class="lead">${esc(l.texto)}</p>
      <ul class="look-pecas">${pecas.map((p) => `<li><a href="produto.html?id=${p.id}">${esc(p.nome)}</a> <b>${brl(p.preco)}</b></li>`).join('')}</ul>
      <p class="look-total">O look inteiro: <b>${brl(total)}</b></p>
      <div class="ctas">
        <button type="button" class="btn btn-dark" data-sep="${l.id}">Separar este look para eu provar</button>
        <a class="btn btn-line" href="loja.html">Ver as peças uma a uma</a>
      </div>`;
    copy.querySelector('[data-sep]')?.addEventListener('click', () => {
      pecas.forEach((p) => {
        const t = p.tamanhos[Math.min(1, p.tamanhos.length - 1)];
        const c = p.cores[0];
        if (estoqueDe(p, t, c.id) <= 0) return;
        api.cart.add({ id: p.id, nome: p.nome, preco: p.preco, tamanho: t, cor: c.id, corNome: c.nome, foto: p.fotos[0], max: estoqueDe(p, t, c.id) });
      });
      toast(LOJA.toastLook);
    });
  };
  paint(0);
  const { gsap } = window;
  if (gsap && window.ScrollTrigger && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.registerPlugin(window.ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const st = window.ScrollTrigger.create({
        trigger: '.lookbook',
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.5,
        onUpdate: (self) => {
          const i = Math.min(LOOKS.length - 1, Math.floor(self.progress * LOOKS.length + 0.001));
          if (paint._i !== i) { paint._i = i; paint(i); }
        },
      });
      return () => st.kill();
    });
  } else {
    /* mobile: botões de avanço */
    const nav = document.createElement('div');
    nav.className = 'look-nav';
    nav.innerHTML = LOOKS.map((_, i) => `<button type="button" aria-label="Look ${i + 1}" data-go="${i}" class="${i === 0 ? 'on' : ''}"></button>`).join('');
    vis.after(nav);
    nav.addEventListener('click', (e) => {
      const b = e.target.closest('[data-go]'); if (!b) return;
      const i = +b.dataset.go; paint(i);
      $$('[data-go]', nav).forEach((x) => x.classList.toggle('on', x === b));
    });
  }
}

/* Destaques */
const dest = document.getElementById('destaques-grid');
if (dest) {
  const ids = ['blazer-palha', 'vestido-midi-floral', 'trench-camel', 'calca-wide-areia', 'slip-ceu', 'bolsa-satchel', 'camisa-egipcio', 'scarpin-nude'];
  dest.innerHTML = ids.map((id) => mapa[id]).filter(Boolean).map((p) => cardHTML(p)).join('');
}

/* Quiz */
const qbox = document.getElementById('quiz');
if (qbox) {
  const ans = {};
  let passo = 0;
  const render = () => {
    if (passo >= QUIZ.perguntas.length) {
      const r = QUIZ.resultado(ans);
      const pecas = r.ids.map((id) => mapa[id]).filter(Boolean);
      const look = r.look;
      const tam = r.tam || '38';
      const linhas = pecas.map((p) => `• ${p.nome} — tam. ${p.tamanhos.includes(tam) ? tam : p.tamanhos[0]}, ${p.cores[0].nome} — ${brl(p.preco)}`).join('\n');
      const msg = `Oi, Helena, vim pelo site da Bruma. Respondi o que a peça precisa fazer e separei estas três:\n\n${linhas}\n\nMeu tamanho mais frequente é ${tam}. Pode separar para eu provar?`;
      qbox.innerHTML = `<div class="q-res" data-reveal>
        <p class="eyebrow">O que a Helena separaria</p>
        <h3 class="display">${esc(r.titulo)}</h3>
        <p class="lead">${esc(r.texto)}</p>
        <div class="loja-grid" style="margin:22px 0">${pecas.map((p) => cardHTML(p)).join('')}</div>
        <div class="ctas">
          <a class="btn btn-dark" id="q-wa" target="_blank" rel="noopener">Mandar meu resultado no WhatsApp</a>
          <button type="button" class="btn btn-line" id="q-add">Separar as três para o provador</button>
        </div>
      </div>`;
      const a = document.getElementById('q-wa'); if (a) a.href = wa(msg);
      document.getElementById('q-add')?.addEventListener('click', () => {
        pecas.forEach((p) => {
          const t = p.tamanhos.includes(tam) ? tam : p.tamanhos[0];
          const c = p.cores[0];
          if (estoqueDe(p, t, c.id) <= 0) return;
          api.cart.add({ id: p.id, nome: p.nome, preco: p.preco, tamanho: t, cor: c.id, corNome: c.nome, foto: p.fotos[0], max: estoqueDe(p, t, c.id) });
        });
        toast(LOJA.toastLook);
      });
      return;
    }
    const p = QUIZ.perguntas[passo];
    qbox.innerHTML = `<p class="q-step">Pergunta ${passo + 1} de ${QUIZ.perguntas.length}</p>
      <h3 class="display">${esc(p.q)}</h3>
      <div class="q-ops">${p.ops.map((o) => `<button type="button" class="q-op" data-id="${o.id}">${esc(o.t)}</button>`).join('')}</div>`;
    qbox.querySelectorAll('.q-op').forEach((b) => b.addEventListener('click', () => { ans[p.id] = b.dataset.id; passo += 1; render(); }));
  };
  render();
}

/* Montador de look */
const mont = document.getElementById('montador');
if (mont) {
  const slots = [
    { id: 'cima', label: 'Por cima — ou um vestido', ids: ['blazer-palha', 'camisa-egipcio', 'sueter-listra', 'trench-camel', 'puffer-sol', 'vestido-midi-floral', 'vestido-ametista', 'slip-ceu', 'chemise-jeans'] },
    { id: 'baixo', label: 'Por baixo', ids: ['calca-wide-areia', 'jeans-reto', 'saia-gode'] },
    { id: 'pe', label: 'Sapato ou bolsa', ids: ['scarpin-nude', 'scarpin-floral', 'bolsa-satchel', 'bolsa-jacquard'] },
  ];
  const sel = { cima: null, baixo: null, pe: null };
  const ehVestido = (id) => mapa[id]?.cats.includes('Vestidos') || id === 'chemise-jeans';
  const pintar = () => {
    const escolhidas = [sel.cima, sel.baixo, sel.pe].map((id) => mapa[id]).filter(Boolean);
    const total = escolhidas.reduce((s, p) => s + p.preco, 0);
    mont.innerHTML = slots.map((s) => {
      const locked = s.id === 'baixo' && sel.cima && ehVestido(sel.cima);
      return `<div class="mslot ${locked ? 'is-lock' : ''}">
        <p class="eyebrow">${esc(s.label)}</p>
        ${locked ? '<p class="lead">Com vestido, a Helena dispensa a peça de baixo.</p>' : ''}
        <div class="mops">${s.ids.map((id) => {
          const p = mapa[id]; if (!p) return '';
          return `<button type="button" class="mop ${sel[s.id] === id ? 'on' : ''}" data-s="${s.id}" data-id="${id}" ${locked ? 'disabled' : ''}>
            ${imgTag(p.fotos[0], p.nome, '140px')}
            <span>${esc(p.nome)}</span>
            <b>${brl(p.preco)}</b>
          </button>`;
        }).join('')}</div>
      </div>`;
    }).join('') + `<div class="m-res">
      <p>O look que você montou: <b>${escolhidas.length ? brl(total) : '—'}</b></p>
      <div class="ctas">
        <button type="button" class="btn btn-dark" id="m-add" ${escolhidas.length ? '' : 'disabled'}>Separar este look para eu provar</button>
        <a class="btn btn-line" id="m-wa" ${escolhidas.length ? '' : 'aria-disabled="true"'}>Pedir opinião da Helena</a>
      </div>
    </div>`;
    mont.querySelectorAll('.mop').forEach((b) => b.addEventListener('click', () => {
      const s = b.dataset.s, id = b.dataset.id;
      sel[s] = sel[s] === id ? null : id;
      if (s === 'cima' && ehVestido(sel.cima)) sel.baixo = null;
      pintar();
    }));
    document.getElementById('m-add')?.addEventListener('click', () => {
      escolhidas.forEach((p) => {
        const t = p.tamanhos[Math.min(1, p.tamanhos.length - 1)];
        const c = p.cores[0];
        if (estoqueDe(p, t, c.id) <= 0) return;
        api.cart.add({ id: p.id, nome: p.nome, preco: p.preco, tamanho: t, cor: c.id, corNome: c.nome, foto: p.fotos[0], max: estoqueDe(p, t, c.id) });
      });
      toast(LOJA.toastLook);
    });
    const waBtn = document.getElementById('m-wa');
    if (waBtn && escolhidas.length) {
      const linhas = escolhidas.map((p) => `• ${p.nome} — ${p.cores[0].nome} — ${brl(p.preco)}`).join('\n');
      waBtn.href = wa(`Oi, Helena, vim pelo site da Bruma. Montei este look e queria sua opinião:\n\n${linhas}\n\nTotal ${brl(total)}. Pode separar para eu provar?`);
      waBtn.target = '_blank'; waBtn.rel = 'noopener';
    }
  };
  pintar();
}

/* Depoimentos, equipe, FAQ */
const deps = document.getElementById('deps');
if (deps) {
  deps.innerHTML = DEPOIMENTOS.map((d) => `<article class="dcard" data-reveal data-trocar="TROCAR">
    <span class="stars" aria-label="${d.nota} de 5">${'★'.repeat(d.nota)}</span>
    <q>${esc(d.texto)}</q>
    <footer style="display:flex;gap:10px;align-items:center;margin-top:12px">${d.foto?imgTag(d.foto,d.nome,'48px','style="width:44px;height:44px;border-radius:50%;object-fit:cover"'):''}<div><b>${esc(d.nome)}</b><br>${esc(d.contexto)} · ${esc(d.data)}</div></footer>
  </article>`).join('');
}
const eq = document.getElementById('equipe-grid');
if (eq) {
  eq.innerHTML = EQUIPE.map((p) => `<article class="tcard" data-reveal>
    ${imgTag(p.foto, p.nome, '(min-width:760px) 30vw, 100vw')}
    <div class="cap"><h3>${esc(p.nome)}</h3><p>${esc(p.cargo)}</p><span>${esc(p.texto)}</span></div>
  </article>`).join('');
}
const faq = document.getElementById('faq-list');
if (faq) {
  faq.innerHTML = FAQ.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');
}

boot();
