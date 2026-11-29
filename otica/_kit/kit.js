/* Kit comum das demos de Ótica (código próprio).
   - WhatsApp: o número vem SÓ de templates/contato.mjs
   - Lenis + GSAP ScrollTrigger, reveals, contadores, depoimentos, selo de demo */
import { WHATSAPP } from '../../templates/contato.mjs';
import { DEPOIMENTOS } from './depoimentos.js';

export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isMobile = () => matchMedia('(max-width: 820px)').matches;

export function bindWa(root = document) {
  root.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

export function abrirWa(msg) { window.open(wa(msg), '_blank', 'noopener'); }

export function depoimentos(chave, render) {
  document.querySelectorAll(`[data-depo="${chave}"]`).forEach((el) => {
    el.innerHTML = (DEPOIMENTOS[chave] || []).map(render).join('');
  });
}

export function iniciar({ lenis = true } = {}) {
  document.documentElement.classList.add('js');
  bindWa();
  const g = window.gsap, ST = window.ScrollTrigger;
  if (!g || !ST) { document.documentElement.classList.add('sem-motion'); return {}; }
  g.registerPlugin(ST);
  let lz = null;
  if (lenis && window.Lenis && !reduce) {
    lz = new window.Lenis({ duration: 1.1, smoothWheel: true });
    lz.on('scroll', ST.update);
    g.ticker.add((t) => lz.raf(t * 1000));
    g.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
      const id = a.getAttribute('href'); if (id.length < 2) return;
      const t = document.querySelector(id); if (!t) return;
      e.preventDefault(); lz.scrollTo(t, { offset: -70 });
    }));
  }
  if (!reduce) {
    g.utils.toArray('[data-r]').forEach((el) => {
      const d = el.dataset.r || 'up';
      const from = { opacity: 0, y: d === 'up' ? 40 : 0, x: d === 'left' ? -50 : d === 'right' ? 50 : 0, scale: d === 'zoom' ? 0.92 : 1 };
      g.from(el, { ...from, duration: 1, ease: 'expo.out', delay: +(el.dataset.d || 0), scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
    });
  }
  g.utils.toArray('[data-count]').forEach((el) => {
    const alvo = parseFloat(el.dataset.count), dec = (el.dataset.count.split('.')[1] || '').length;
    const o = { v: 0 };
    const fmt = (v) => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    if (reduce) { el.textContent = fmt(alvo); return; }
    el.textContent = fmt(0);
    g.to(o, { v: alvo, duration: 1.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = fmt(o.v)) });
  });
  return { gsap: g, ST, lenis: lz };
}

/* Selo discreto no rodapé: não atrapalha a apresentação ao vivo */
export function seloDemo() {
  const f = document.querySelector('footer') || document.body;
  const s = document.createElement('a');
  s.href = '../../modelos/';
  s.className = 'selo-demo';
  s.textContent = 'Modelo de demonstração · ver outros modelos →';
  s.style.cssText = 'display:block;text-align:center;font:600 11px/1 system-ui,sans-serif;letter-spacing:.04em;padding:22px 0 0;opacity:.6;color:inherit;text-decoration:none;width:100%';
  f.appendChild(s);
}
