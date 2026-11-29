/* core.js — utilidades das demos de Uniformes (Aliança, Turma Nova, Linha de Fundo).
   O número do WhatsApp vem da <meta name="wa">, que o build.mjs preenche com templates/contato.mjs. */
(function () {
  const d = document, html = d.documentElement;
  html.classList.add('js');
  const WA = (d.querySelector('meta[name="wa"]') || {}).content || '5511930729435';
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const waUrl = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  window.U = { WA, waUrl, reduz, abrirWA: (msg) => window.open(waUrl(msg), '_blank', 'noopener') };

  /* links de WhatsApp com mensagem contextual */
  d.querySelectorAll('[data-wa]').forEach((a) => {
    a.href = waUrl(a.dataset.wa);
    a.target = '_blank'; a.rel = 'noopener';
  });

  /* revelação em cascata */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  d.querySelectorAll('[data-r]').forEach((el, i) => {
    if (!el.style.getPropertyValue('--i')) el.style.setProperty('--i', el.dataset.r || 0);
    io.observe(el);
  });

  /* contadores */
  const fmt = (n, dec) => n.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  const cio = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cio.unobserve(e.target);
    const el = e.target, alvo = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduz) { el.textContent = fmt(alvo, dec); return; }
    const t0 = performance.now(), dur = 1400;
    const tick = (t) => { const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(alvo * k, dec); if (p < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  }), { threshold: .4 });
  d.querySelectorAll('[data-count]').forEach((el) => cio.observe(el));

  /* rolagem suave + GSAP */
  if (!reduz && window.Lenis) {
    const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
    window.U.lenis = lenis;
    if (window.ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    } else { const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
    d.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener('click', (ev) => {
      const id = a.getAttribute('href'); if (id.length < 2) return; const alvo = d.querySelector(id);
      if (alvo) { ev.preventDefault(); lenis.scrollTo(alvo, { offset: -70 }); }
    }));
  }
  if (window.gsap && window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  /* barra de topo que muda ao rolar */
  const top = d.querySelector('[data-topbar]');
  if (top) { const f = () => top.classList.toggle('sol', scrollY > 40); addEventListener('scroll', f, { passive: true }); f(); }
})();
