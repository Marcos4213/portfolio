/* Kit compartilhado das demos de Salão & Estética.
   - WhatsApp: o número vem de UMA constante (templates/contato.mjs).
   - Rolagem suave (Lenis) + GSAP ScrollTrigger, com fallback para prefers-reduced-motion. */
import { WHATSAPP } from '../../templates/contato.mjs';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** Links [data-wa="mensagem"] viram wa.me com texto pronto. */
export function bindWhatsApp(root = document) {
  $$('[data-wa]', root).forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

/** Abre o WhatsApp com a mensagem e mostra uma prévia do texto (efeito de "mensagem pronta"). */
export function sendWhatsApp(msg) {
  window.open(wa(msg), '_blank', 'noopener');
}

/** Lenis + ScrollTrigger sincronizados. */
export function smooth() {
  const { gsap, ScrollTrigger } = window;
  gsap.registerPlugin(ScrollTrigger);
  if (reduce || !window.Lenis) return null;
  const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -70 }); }
  }));
  return lenis;
}

/** Reveal em cascata: [data-reveal] (grupo: [data-stagger] nos filhos). */
export function reveals() {
  const els = $$('[data-reveal]');
  if (reduce) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach((e, i) => {
    if (e.parentElement?.hasAttribute('data-stagger')) {
      const idx = [...e.parentElement.children].indexOf(e);
      e.style.setProperty('--d', `${idx * 90}ms`);
    }
    io.observe(e);
  });
}

/** Texto que acende palavra por palavra conforme a rolagem: [data-words]. */
export function wordsOnScroll() {
  const { gsap } = window;
  $$('[data-words]').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
    if (reduce) return;
    gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.14 }, {
      opacity: 1, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
    });
  });
}

/** Contadores [data-count="2300"] com data-dec e data-prefix/suffix. */
export function counters() {
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target; io.unobserve(el);
    const end = parseFloat(el.dataset.count); const dec = +(el.dataset.dec || 0);
    const fmt = (v) => (el.dataset.prefix || '') + v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (el.dataset.suffix || '');
    if (reduce) { el.textContent = fmt(end); return; }
    const t0 = performance.now(); const dur = 1600;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(end * e); if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((e) => io.observe(e));
}

/** Slider antes/depois acessível: .ba com input[type=range]. */
export function beforeAfter() {
  $$('.ba').forEach((ba) => {
    const r = $('input', ba);
    const set = (v) => ba.style.setProperty('--pos', `${v}%`);
    r.addEventListener('input', () => set(r.value)); set(r.value);
  });
}

/** Botões magnéticos (só desktop). */
export function magnetic() {
  if (!fine || reduce) return;
  $$('[data-magnetic]').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/** Header ganha fundo ao rolar. */
export function header(sel = '.hd') {
  const h = $(sel); if (!h) return;
  const on = () => h.classList.toggle('is-scrolled', scrollY > 24);
  addEventListener('scroll', on, { passive: true }); on();
}

/** Ano corrente no rodapé. */
export function year() { $$('[data-year]').forEach((e) => { e.textContent = new Date().getFullYear(); }); }

export function boot() {
  bindWhatsApp(); reveals(); counters(); beforeAfter(); magnetic(); header(); year();
  const lenis = window.gsap ? smooth() : null;
  if (window.gsap) wordsOnScroll();
  return lenis;
}
