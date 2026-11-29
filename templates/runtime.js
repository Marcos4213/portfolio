/* Interações das demos. Tudo opcional: se o bloco não existe, não faz nada. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const brl = (n) =>
    Number(n).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const wa = (num, msg) =>
    `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

  /* progresso */
  const bar = $('.progress');
  if (bar) {
    const onScroll = () => {
      const m = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${m > 0 ? Math.min(scrollY / m, 1) : 0})`;
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* reveal: scroll-driven quando existe; senão IntersectionObserver */
  const rises = $$('.rise');
  const canTimeline = CSS.supports && CSS.supports('animation-timeline: view()');
  if (!reduce && rises.length && !canTimeline) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    rises.forEach((el) => io.observe(el));
  } else {
    rises.forEach((el) => el.classList.add('in'));
  }

  /* contadores */
  $$('[data-count]').forEach((el) => {
    const target = parseFloat(el.dataset.count);
    const decimals = (el.dataset.count.split('.')[1] || '').length;
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    if (reduce || Number.isNaN(target)) return;
    const run = () => {
      const t0 = performance.now();
      const dur = 1100;
      const step = (now) => {
        const p = Math.min((now - t0) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const val = target * eased;
        el.textContent =
          prefix +
          val.toLocaleString('pt-BR', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals,
          }) +
          suffix;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const io = new IntersectionObserver(
      (ents) => {
        if (ents.some((e) => e.isIntersecting)) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.6 }
    );
    io.observe(el);
  });

  /* parallax sutil */
  const paras = $$('[data-parallax]');
  if (!reduce && paras.length) {
    let ticking = false;
    const apply = () => {
      const mid = innerHeight / 2;
      paras.forEach((el) => {
        const r = el.getBoundingClientRect();
        const delta = (r.top + r.height / 2 - mid) / innerHeight;
        const amt = parseFloat(el.dataset.parallax) || 0.08;
        el.style.transform = `translate3d(0, ${delta * amt * -80}px, 0)`;
      });
      ticking = false;
    };
    addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(apply);
        }
      },
      { passive: true }
    );
    apply();
  }

  /* antes / depois */
  $$('[data-ba]').forEach((box) => {
    const range = $('input[type="range"]', box);
    if (!range) return;
    const set = (v) => box.style.setProperty('--p', v + '%');
    set(range.value);
    range.addEventListener('input', () => set(range.value));
    box.addEventListener('pointerdown', (ev) => {
      if (ev.target === range) return;
      const move = (e) => {
        const r = box.getBoundingClientRect();
        const x = Math.min(Math.max(e.clientX - r.left, 0), r.width);
        const pct = Math.round((x / r.width) * 100);
        range.value = pct;
        set(pct);
      };
      move(ev);
      const up = () => {
        removeEventListener('pointermove', move);
        removeEventListener('pointerup', up);
      };
      addEventListener('pointermove', move);
      addEventListener('pointerup', up);
    });
  });

  /* abas e filtros */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[data-tab]', root);
    const panels = $$('[data-panel]', root);
    const activate = (id) => {
      tabs.forEach((t) => {
        const on = t.dataset.tab === id;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => {
        p.hidden = p.dataset.panel !== id;
      });
    };
    tabs.forEach((t) =>
      t.addEventListener('click', () => activate(t.dataset.tab))
    );
  });

  $$('[data-filter]').forEach((root) => {
    const buttons = $$('[data-cat]', root);
    const items = $$('[data-item]', root);
    buttons.forEach((b) =>
      b.addEventListener('click', () => {
        const cat = b.dataset.cat;
        buttons.forEach((x) =>
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false')
        );
        items.forEach((it) => {
          it.hidden = cat !== 'all' && it.dataset.item !== cat;
        });
      })
    );
  });

  /* carrossel */
  $$('[data-carousel]').forEach((root) => {
    const track = $('.track', root);
    if (!track) return;
    const step = () => track.clientWidth * 0.86;
    $('[data-prev]', root)?.addEventListener('click', () =>
      track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' })
    );
    $('[data-next]', root)?.addEventListener('click', () =>
      track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' })
    );
  });

  /* agenda */
  $$('[data-agenda]').forEach((root) => {
    const num = root.dataset.wa;
    const casa = root.dataset.nome;
    const horas = JSON.parse(root.dataset.horarios || '[]');
    const fechado = (root.dataset.fechado || '0')
      .split(',')
      .map((n) => Number(n));
    const diasBox = $('[data-ag-dias]', root);
    const horasBox = $('[data-ag-horas]', root);
    const resumo = $('[data-ag-resumo]', root);
    const cta = $('[data-ag-cta]', root);
    const state = { servico: '', preco: '', dur: '', dia: '', hora: '' };
    const wd = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];

    const paint = () => {
      const ok = state.servico && state.dia && state.hora;
      if (resumo) {
        resumo.textContent = ok
          ? `${state.servico} · ${state.dia} · ${state.hora} · ${state.preco}`
          : 'Escolha o serviço, o dia e o horário.';
      }
      if (cta) {
        cta.classList.toggle('is-off', !ok);
        cta.setAttribute('aria-disabled', ok ? 'false' : 'true');
        if (ok) {
          cta.href = wa(
            num,
            `Olá! Quero agendar na ${casa}: ${state.servico} (${state.preco}, ${state.dur}) no dia ${state.dia} às ${state.hora}.`
          );
        }
      }
    };

    $$('[data-ag-servico]', root).forEach((b) =>
      b.addEventListener('click', () => {
        $$('[data-ag-servico]', root).forEach((x) =>
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false')
        );
        state.servico = b.dataset.nome;
        state.preco = b.dataset.preco;
        state.dur = b.dataset.dur || '';
        paint();
      })
    );
    $('[data-ag-servico][aria-pressed="true"]', root)?.click();

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    let primeiroDia = true;
    for (let i = 0; i < 14; i++) {
      const d = new Date(hoje);
      d.setDate(hoje.getDate() + i);
      if (fechado.includes(d.getDay())) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      const label = `${d.getDate()} ${wd[d.getDay()]}`;
      const iso = d.toLocaleDateString('pt-BR');
      btn.innerHTML = `<b>${d.getDate()}</b><span>${wd[d.getDay()]}</span>`;
      btn.addEventListener('click', () => {
        $$('[data-ag-dias] button', root).forEach((x) =>
          x.setAttribute('aria-pressed', 'false')
        );
        btn.setAttribute('aria-pressed', 'true');
        state.dia = iso;
        state.hora = '';
        horasBox.innerHTML = '';
        horas.forEach((h, idx) => {
          const hb = document.createElement('button');
          hb.type = 'button';
          hb.textContent = h;
          /* alguns horários “cheios” só pra parecer agenda real */
          const cheio = (d.getDate() + idx) % 7 === 0;
          if (cheio) {
            hb.disabled = true;
            hb.title = 'Horário preenchido';
          }
          hb.addEventListener('click', () => {
            $$('[data-ag-horas] button', root).forEach((x) =>
              x.setAttribute('aria-pressed', 'false')
            );
            hb.setAttribute('aria-pressed', 'true');
            state.hora = h;
            paint();
          });
          horasBox.appendChild(hb);
        });
        paint();
      });
      diasBox.appendChild(btn);
      if (primeiroDia) {
        primeiroDia = false;
        btn.click();
      }
    }
    paint();
    cta?.addEventListener('click', (e) => {
      if (cta.classList.contains('is-off')) e.preventDefault();
    });
  });

  /* sacola */
  $$('[data-shop]').forEach((root) => {
    const num = root.dataset.wa;
    const casa = root.dataset.nome;
    const items = new Map();
    const list = $('[data-bag-list]', root);
    const totalEl = $('[data-bag-total]', root);
    const countEl = $('[data-bag-count]', root);
    const go = $('[data-bag-go]', root);
    const bag = $('[data-bag]', root);

    const render = () => {
      const arr = [...items.values()];
      const total = arr.reduce((s, it) => s + it.preco * it.qtd, 0);
      const qtd = arr.reduce((s, it) => s + it.qtd, 0);
      if (countEl) countEl.textContent = String(qtd);
      const fab = $('[data-bag-open]', root);
      if (fab) fab.hidden = qtd === 0;
      if (totalEl) totalEl.textContent = brl(total);
      if (list) {
        list.innerHTML = arr.length
          ? arr
              .map(
                (it) => `<div class="bag-row">
              <div><b>${it.nome}</b><small>${brl(it.preco)}</small></div>
              <div class="qty">
                <button type="button" data-q="-1" data-id="${it.id}" aria-label="Diminuir">−</button>
                <span>${it.qtd}</span>
                <button type="button" data-q="1" data-id="${it.id}" aria-label="Aumentar">+</button>
              </div>
            </div>`
              )
              .join('')
          : '<p class="bag-empty">Sua sacola está vazia.</p>';
      }
      if (go) {
        const linhas = arr
          .map((it) => `• ${it.qtd}× ${it.nome} (${brl(it.preco)})`)
          .join('\n');
        go.href = wa(
          num,
          `Olá! Quero fechar este pedido na ${casa}:\n${linhas}\nTotal: ${brl(total)}`
        );
        go.classList.toggle('is-off', !arr.length);
      }
    };

    root.addEventListener('click', (e) => {
      const add = e.target.closest('[data-add]');
      if (add && root.contains(add)) {
        const id = add.dataset.id;
        const cur = items.get(id) || {
          id,
          nome: add.dataset.nome,
          preco: Number(add.dataset.preco),
          qtd: 0,
        };
        cur.qtd += 1;
        items.set(id, cur);
        render();
        bag?.removeAttribute('hidden');
        add.classList.add('added');
        setTimeout(() => add.classList.remove('added'), 500);
        return;
      }
      const q = e.target.closest('[data-q]');
      if (q) {
        const it = items.get(q.dataset.id);
        if (!it) return;
        it.qtd += Number(q.dataset.q);
        if (it.qtd <= 0) items.delete(q.dataset.id);
        render();
      }
    });

    $('[data-bag-open]', root)?.addEventListener('click', () =>
      bag?.removeAttribute('hidden')
    );
    $('[data-bag-close]', root)?.addEventListener('click', () =>
      bag?.setAttribute('hidden', '')
    );
    bag?.addEventListener('click', (e) => {
      if (e.target === bag) bag.setAttribute('hidden', '');
    });
    render();
  });

  /* simulador de orçamento */
  $$('[data-sim]').forEach((root) => {
    const base = Number(root.dataset.base || 0);
    const num = root.dataset.wa;
    const casa = root.dataset.nome;
    const out = $('[data-sim-preco]', root);
    const cta = $('[data-sim-cta]', root);
    const unit = $('[data-sim-unit]', root);
    const steps = $$('[data-sim-step]', root);

    const selected = () =>
      steps.map((step) => {
        const b = $('[aria-pressed="true"]', step) || $('button', step);
        return {
          titulo: step.dataset.titulo || '',
          label: b?.dataset.label || b?.textContent?.trim() || '',
          fator: Number(b?.dataset.fator || 1),
          soma: Number(b?.dataset.soma || 0),
        };
      });

    const paint = () => {
      const sel = selected();
      let preco = base;
      sel.forEach((s) => {
        preco = preco * s.fator + s.soma;
      });
      preco = Math.round(preco);
      if (out) out.textContent = brl(preco);
      if (unit) {
        const q = sel.find((s) => /mil|unid|qtd|quantidade/i.test(s.titulo));
        unit.textContent = q ? `${q.label}` : '';
      }
      if (cta) {
        const resumo = sel.map((s) => `${s.titulo}: ${s.label}`).join(' · ');
        cta.href = wa(
          num,
          `Olá! Quero um orçamento na ${casa}.\n${resumo}\nEstimativa no site: ${brl(preco)}.`
        );
      }
    };

    steps.forEach((step) => {
      const buttons = $$('button', step);
      if (buttons[0] && buttons[0].getAttribute('aria-pressed') !== 'true') {
        buttons.forEach((b, i) =>
          b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false')
        );
      }
      buttons.forEach((b) =>
        b.addEventListener('click', () => {
          buttons.forEach((x) =>
            x.setAttribute('aria-pressed', x === b ? 'true' : 'false')
          );
          paint();
        })
      );
    });
    paint();
  });

  /* mini-quiz */
  $$('[data-quiz]').forEach((root) => {
    const steps = $$('[data-quiz-step]', root);
    const result = $('[data-quiz-result]', root);
    const num = root.dataset.wa;
    const casa = root.dataset.nome;
    let i = 0;
    const picks = [];
    const show = (n) => {
      steps.forEach((s, idx) => {
        s.hidden = idx !== n;
      });
    };
    show(0);
    root.addEventListener('click', (e) => {
      const choice = e.target.closest('[data-quiz-choice]');
      if (!choice) return;
      picks.push({
        q: steps[i].dataset.q || `Pergunta ${i + 1}`,
        a: choice.dataset.label || choice.textContent.trim(),
        key: choice.dataset.key || 'a',
      });
      i += 1;
      if (i < steps.length) {
        show(i);
        return;
      }
      steps.forEach((s) => {
        s.hidden = true;
      });
      const tally = {};
      picks.forEach((p) => {
        tally[p.key] = (tally[p.key] || 0) + 1;
      });
      const ordered = Object.entries(tally).sort((a, b) => b[1] - a[1]);
      let winner = ordered[0][0];
      let tpl = $(`template[data-result="${winner}"]`, root);
      if (!tpl) {
        const alt = picks.find((p) => $(`template[data-result="${p.key}"]`, root));
        if (alt) {
          winner = alt.key;
          tpl = $(`template[data-result="${winner}"]`, root);
        }
      }
      if (result && tpl) {
        result.hidden = false;
        result.innerHTML = tpl.innerHTML;
        const link = $('[data-quiz-go]', result);
        const nomeRes = result.querySelector('h3')?.textContent?.trim() || winner;
        if (link) {
          const respostas = picks.map((p) => `${p.q}: ${p.a}`).join(' · ');
          link.href = wa(
            num,
            `Olá! Fiz o quiz da ${casa} e o resultado foi “${nomeRes}”.\n${respostas}\nQuero seguir com isso.`
          );
        }
      }
    });
  });

  /* configurador (uniforme / produto) */
  $$('[data-config]').forEach((root) => {
    const label = $('[data-config-label]', root);
    const groups = $$('[data-config-group]', root);
    const paint = () => {
      const parts = groups.map((g) => {
        const b = $('[aria-pressed="true"]', g);
        return b ? `${g.dataset.key}: ${b.dataset.val}` : '';
      });
      if (label) label.textContent = parts.filter(Boolean).join(' · ');
      const add = $('[data-config-add]', root);
      if (add) {
        add.dataset.nome = `${root.dataset.base} (${parts.filter(Boolean).join(', ')})`;
      }
    };
    groups.forEach((g) => {
      const buttons = $$('button', g);
      buttons.forEach((b, i) =>
        b.setAttribute('aria-pressed', i === 0 ? 'true' : 'false')
      );
      buttons.forEach((b) =>
        b.addEventListener('click', () => {
          buttons.forEach((x) =>
            x.setAttribute('aria-pressed', x === b ? 'true' : 'false')
          );
          paint();
        })
      );
    });
    paint();
  });

  /* nav mobile */
  const navBtn = $('[data-nav-btn]');
  const navPanel = $('[data-nav-panel]');
  navBtn?.addEventListener('click', () => {
    const open = navPanel.hasAttribute('hidden');
    if (open) navPanel.removeAttribute('hidden');
    else navPanel.setAttribute('hidden', '');
    navBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navPanel?.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      navPanel.setAttribute('hidden', '');
      navBtn?.setAttribute('aria-expanded', 'false');
    }
  });
})();
