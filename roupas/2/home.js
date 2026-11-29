import { LOJA, PRODUTOS, DEPOIMENTOS, FAQ, CHEGOU } from './dados.js';
import { boot, iniciarLoja, bindDrawer, cardHTML, brl, wa, $, $$, toast, estoqueDe } from '../_kit/loja.js';
import { imgTag, esc, formatarCep, fretePorCep, reduce } from '../_kit/kit.js';

const api = iniciarLoja(LOJA, PRODUTOS);
bindDrawer();
const mapa = Object.fromEntries(PRODUTOS.map((p) => [p.id, p]));

/* Countdown até 7/12/2026 23:59 (America/Sao_Paulo, UTC-3) */
const alvo = Date.parse('2026-12-08T02:59:59.000Z'); /* 7/12 23:59-03 */
const cd = document.getElementById('countdown');
function tick() {
  if (!cd) return;
  const s = Math.max(0, Math.floor((alvo - Date.now()) / 1000));
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  cd.textContent = s <= 0 ? 'A promo da semana encerrou.' : `${d}d ${String(h).padStart(2, '0')}h ${String(m).padStart(2, '0')}min para o fim da etiqueta`;
}
tick(); setInterval(tick, 30000);

/* Chegou hoje */
const chegou = document.getElementById('chegou-grid');
if (chegou) {
  chegou.innerHTML = CHEGOU.map((id) => mapa[id]).filter(Boolean).map((p) => cardHTML(p)).join('');
}

/* Promo */
const promo = document.getElementById('promo-grid');
if (promo) {
  const list = PRODUTOS.filter((p) => p.promo);
  promo.innerHTML = list.map((p) => cardHTML(p)).join('');
}

/* Teaser loja */
const teaser = document.getElementById('teaser-grid');
if (teaser) {
  const ids = ['tee-branca', 'jeans-mom', 'moletom-amarelo', 'jaqueta-jeans', 'tenis-branco', 'camisa-jeans', 'shorts-jeans', 'bolsa-transversal'];
  teaser.innerHTML = ids.map((id) => mapa[id]).filter(Boolean).map((p) => cardHTML(p)).join('');
}

/* Guia de tamanho interativo */
const guia = document.getElementById('guia-app');
if (guia) {
  const linhas = LOJA.guia;
  guia.innerHTML = `<table class="guia">
    <thead><tr>${linhas[0].map((c) => `<th>${esc(c)}</th>`).join('')}</tr></thead>
    <tbody>${linhas.slice(1).map((r, i) => `<tr data-row="${i}" tabindex="0">${r.map((c) => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table>
  <form class="guia-form" id="guia-form">
    <p>Conta o tamanho que você mais usa. A Tânia te devolve um recado direto.</p>
    <div class="field"><span>Peça</span>
      <select id="g-peca">
        <option value="camiseta">Camiseta ou moletom</option>
        <option value="jeans">Calça jeans</option>
        <option value="jaqueta">Jaqueta</option>
      </select>
    </div>
    <div class="field"><span>O que costuma servir</span>
      <select id="g-tam">
        <option value="38aperto">38, mas aperta quando eu sento</option>
        <option value="38ok">38 tranquilo</option>
        <option value="40">40</option>
        <option value="42">42</option>
        <option value="P">P nas camisetas</option>
        <option value="M">M nas camisetas</option>
        <option value="G">G nas camisetas</option>
      </select>
    </div>
    <button type="submit" class="btn btn-dark">Ouvir a Tânia</button>
    <p class="msg" id="g-out" hidden></p>
  </form>`;
  document.getElementById('guia-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const peca = document.getElementById('g-peca').value;
    const tam = document.getElementById('g-tam').value;
    let recado = '';
    if (peca === 'jeans' && tam === '38aperto') recado = 'Pega o 40. O cós da mom e da clássica não perdoa quando você senta. A troca é no balcão, 7 dias, se ainda assim sobrar.';
    else if (peca === 'jeans' && tam === '38ok') recado = 'Fica no 38. Se quiser, prova o 40 também — mas o 38 deve servir.';
    else if (peca === 'jeans') recado = `Leva o ${tam === '40' ? '40' : tam === '42' ? '42' : 'seu número de sempre'}. Se estiver entre dois, o maior. Troca em 7 dias.`;
    else if (tam === '38aperto' || tam === 'P') recado = 'Na camiseta e no moletom, vai de M. No P costuma apertar no peito e na manga. Troca no balcão se quiser o P depois.';
    else if (tam === 'M' || tam === '38ok') recado = 'M nas camisetas e no moletom. Se gosta oversized, pega o G no moletom e fica no M na camiseta.';
    else recado = 'Fica no tamanho que você já usa. Se gosta mais solto no moletom, sobe um. A troca é no balcão, 7 dias, com etiqueta.';
    const out = document.getElementById('g-out');
    out.hidden = false;
    out.textContent = recado;
    out.className = 'msg ok';
  });
}

/* CEP na home */
const cepForm = document.getElementById('cep-home');
if (cepForm) {
  cepForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('cep-in');
    input.value = formatarCep(input.value);
    const out = document.getElementById('cep-out');
    const r = fretePorCep(input.value, { freteGratisAcima: LOJA.freteGratisAcima, subtotal: 0, entrega: 'entregar' });
    if (!r.ok) { out.textContent = r.msg; out.className = 'msg err'; return; }
    out.className = 'msg ok';
    out.textContent = `Entrega em ${r.area}: ${brl(r.valor)} · ${r.prazo}. A partir de ${brl(LOJA.freteGratisAcima)} o frete é grátis. Retirada no Centro é sempre grátis, e se pedir até as 16h retira no mesmo dia.`;
  });
}

/* Depo + FAQ */
const deps = document.getElementById('deps');
if (deps) {
  deps.innerHTML = DEPOIMENTOS.map((d) => `<article class="dcard" data-reveal data-trocar="TROCAR">
    <span class="stars" aria-label="${d.nota} de 5">${'★'.repeat(d.nota)}</span>
    <q>${esc(d.texto)}</q>
    <footer style="display:flex;gap:10px;align-items:center;margin-top:12px">${d.foto?imgTag(d.foto,d.nome,'48px','style="width:44px;height:44px;border-radius:50%;object-fit:cover"'):''}<div><b>${esc(d.nome)}</b><br>${esc(d.contexto)} · ${esc(d.data)}</div></footer>
  </article>`).join('');
}
const faq = document.getElementById('faq-list');
if (faq) faq.innerHTML = FAQ.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('');

/* Celular 3D: gira com a rolagem e as bolhas aparecem */
const { gsap } = window;
if (gsap && window.ScrollTrigger) {
  gsap.registerPlugin(window.ScrollTrigger);
  const phone = document.querySelector('.phone');
  const bubs = document.querySelectorAll('.bub');
  if (phone && !reduce) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.phone-sec', start: 'top 75%', end: 'center 40%', scrub: 0.6 } });
    tl.to(phone, { rotateY: 0, rotateX: 0, rotateZ: 0, ease: 'power2.out', duration: 1 }, 0);
    bubs.forEach((b, i) => {
      tl.to(b, { opacity: 1, y: 0, scale: 1, duration: 0.35 }, 0.15 + i * 0.12);
    });
  } else {
    bubs.forEach((b) => { b.style.opacity = 1; b.style.transform = 'none'; });
  }
}

boot();
