/* ============================================================
   motion.js — revelação por scroll, parallax, contadores, tilt
   Progressive enhancement: sem JS a página continua legível.
   ============================================================ */
(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- barra de progresso ---------- */
  const bar = document.querySelector('.progress');
  const nav = document.querySelector('.nav');
  let ticking = false;

  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(scrollY / max, 1) : 0})`;
      if (nav) nav.classList.toggle('is-scrolled', scrollY > 40);
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal com stagger ---------- */
  const revealEls = [...document.querySelectorAll('.reveal')];
  if (reduce) {
    revealEls.forEach(el => el.classList.add('in'));
  } else {
    // stagger automático por container
    document.querySelectorAll('[data-stagger]').forEach(group => {
      const step = Number(group.dataset.stagger) || 90;
      [...group.children].forEach((child, i) => {
        if (child.classList.contains('reveal')) child.style.setProperty('--d', `${i * step}ms`);
      });
    });

    const pending = new Set(revealEls);

    const show = (el) => {
      if (!pending.has(el)) return;
      pending.delete(el);
      el.classList.add('in');
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) show(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    revealEls.forEach(el => io.observe(el));

    // rede de segurança: revela tudo que já passou da dobra,
    // mesmo em scroll muito rápido (flick) ou salto por âncora
    const sweep = () => {
      if (!pending.size) return;
      const limit = innerHeight * 0.94;
      for (const el of pending) {
        if (el.getBoundingClientRect().top < limit) show(el);
      }
    };
    addEventListener('scroll', sweep, { passive: true });
    addEventListener('resize', sweep, { passive: true });
    sweep();

    // último recurso: nada fica invisível pra sempre
    setTimeout(() => revealEls.forEach(show), 4000);
  }

  /* ---------- contadores ---------- */
  const counters = [...document.querySelectorAll('[data-count]')];
  if (counters.length && !reduce) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = el.dataset.count;
        const target = parseFloat(raw.replace(',', '.'));
        const suffix = el.dataset.suffix || '';
        const decimals = (raw.split(/[.,]/)[1] || '').length;
        const dur = 1200;
        const t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          const val = target * eased;
          el.textContent = (decimals
            ? val.toFixed(decimals).replace('.', ',')
            : Math.round(val).toLocaleString('pt-BR')) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(el => cio.observe(el));
  } else {
    counters.forEach(el => {
      el.textContent = el.dataset.count + (el.dataset.suffix || '');
    });
  }

  if (reduce) return;

  /* ---------- parallax ---------- */
  const pEls = [...document.querySelectorAll('[data-parallax]')];
  if (pEls.length) {
    let raf = 0;
    const run = () => {
      const vh = innerHeight;
      pEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.12;
        const r = el.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * -speed;
        el.style.transform = `translate3d(0,${offset.toFixed(2)}px,0)`;
      });
      raf = 0;
    };
    addEventListener('scroll', () => {
      if (!raf) raf = requestAnimationFrame(run);
    }, { passive: true });
    run();
  }

  /* ---------- tilt 3D no mockup ---------- */
  const tilt = document.querySelector('[data-tilt]');
  if (tilt && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const max = 7;
    tilt.addEventListener('pointermove', (e) => {
      const r = tilt.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform =
        `perspective(900px) rotateY(${px * max}deg) rotateX(${-py * max}deg) translateY(-2px)`;
    });
    tilt.addEventListener('pointerleave', () => {
      tilt.style.transform = 'perspective(900px) rotateY(0) rotateX(0)';
    });
  }

  /* ---------- brilho que segue o cursor nos cards ---------- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.querySelectorAll('.card').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });
  }
})();
