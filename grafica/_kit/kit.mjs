/* Kit das demos artesanais de Gráfica (Pilar, Na Hora, Mimo).
   O número vem de templates/contato.mjs: troque SÓ lá. */
import { WHATSAPP } from '../../templates/contato.mjs';

export const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

/** Liga todo [data-wa="mensagem"] ao WhatsApp com a mensagem pronta. */
export function ligarWhats(root = document) {
  root.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

/** Rolagem suave (Lenis) sincronizada com o GSAP ScrollTrigger. */
export function rolagemSuave() {
  const { gsap, ScrollTrigger, Lenis } = window;
  if (gsap && ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  if (reduz || !Lenis) return null;
  const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
  if (gsap && ScrollTrigger) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const alvo = document.querySelector(a.getAttribute('href'));
      if (!alvo) return;
      e.preventDefault();
      lenis.scrollTo(alvo, { offset: -70 });
    });
  });
  return lenis;
}

/** Revela [data-rv] ao entrar na tela (o CSS só esconde quando html.js existe). */
export function revelar() {
  const els = document.querySelectorAll('[data-rv]');
  if (reduz || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  els.forEach((e) => io.observe(e));
}

/** Contadores: <b data-count="1.2" data-dec="1" data-pre="" data-suf=" mi">0</b> */
export function contadores() {
  const fmt = (v, d) => v.toLocaleString('pt-BR', { minimumFractionDigits: d, maximumFractionDigits: d });
  const els = document.querySelectorAll('[data-count]');
  const run = (el) => {
    const to = parseFloat(el.dataset.count), d = +(el.dataset.dec || 0);
    const pre = el.dataset.pre || '', suf = el.dataset.suf || '';
    if (reduz) { el.textContent = pre + fmt(to, d) + suf; return; }
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(to * e, d) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
  }), { threshold: 0.6 });
  els.forEach((e) => io.observe(e));
}

/** Slider antes/depois acessível: .ba com <input type=range> dentro. */
export function antesDepois(root = document) {
  root.querySelectorAll('.ba').forEach((ba) => {
    const r = ba.querySelector('input[type=range]');
    const set = () => ba.style.setProperty('--pos', r.value + '%');
    r.addEventListener('input', set); set();
  });
}

/** Desenha depoimentos de grafica/depoimentos.mjs dentro de um container. */
export function depoimentos(el, lista, render) {
  if (!el) return;
  el.innerHTML = lista.map(render).join('');
}

export const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });
export const brl2 = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2 });
