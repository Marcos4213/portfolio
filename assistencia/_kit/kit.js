/* Kit das demos de Assistência técnica de celular.
   - WhatsApp: o número vem de UMA constante (templates/contato.mjs). */
import { WHATSAPP } from '../../templates/contato.mjs';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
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

/** Reveal em cascata: [data-reveal]; filhos de [data-stagger] ganham atraso. */
export function reveals() {
  const els = $$('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => {
    if (e.parentElement?.hasAttribute('data-stagger')) {
      const idx = [...e.parentElement.children].indexOf(e);
      e.style.setProperty('--d', `${Math.min(idx, 6) * 80}ms`);
    }
    io.observe(e);
  });
}

/** Contadores [data-count="8400"] animam quando entram na tela. */
export function counters() {
  const els = $$('[data-count]');
  const fmt = (el, v) => { el.textContent = (el.dataset.prefix || '') + Math.round(v).toLocaleString('pt-BR') + (el.dataset.suffix || ''); };
  if (reduce || !('IntersectionObserver' in window)) { els.forEach((el) => fmt(el, +el.dataset.count)); return; }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, to = +el.dataset.count, t0 = performance.now(), dur = 1400;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); fmt(el, to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: .4 });
  els.forEach((el) => { fmt(el, 0); io.observe(el); });
}

/** Header ganha borda ao rolar. */
export function header() {
  const hd = $('.hd'); if (!hd) return;
  const on = () => hd.classList.toggle('is-scrolled', scrollY > 8);
  on(); addEventListener('scroll', on, { passive: true });
}
