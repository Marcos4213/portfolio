/* ============================================================
   arquetipos.js — interações dos 4 layouts
   loja (sacola) · agenda (calendário) · orcamento (configurador)
   Progressive enhancement: sem JS, o conteúdo continua legível
   e os CTAs levam ao WhatsApp direto.
   ============================================================ */
(() => {
  const brl = (n) =>
    'R$ ' +
    Number(n).toLocaleString('pt-BR', {
      minimumFractionDigits: Number.isInteger(Number(n)) ? 0 : 2,
      maximumFractionDigits: 2,
    });
  const wa = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;

  /* ==========================================================
     1) LOJA — filtro por categoria + sacola
     ========================================================== */
  const shop = document.querySelector('[data-shop]');
  if (shop) {
    const prods = [...shop.querySelectorAll('.prod')];
    const cats = [...document.querySelectorAll('.cat')];
    const countEl = document.querySelector('[data-count-itens]');

    const setCount = (n) => {
      if (countEl) countEl.textContent = n + (n === 1 ? ' item' : ' itens');
    };

    cats.forEach((cat) => {
      cat.addEventListener('click', () => {
        cats.forEach((c) => c.setAttribute('aria-pressed', String(c === cat)));
        const alvo = cat.dataset.cat;
        let n = 0;
        prods.forEach((p) => {
          const mostra = alvo === 'all' || p.dataset.cat === alvo;
          p.classList.toggle('is-hidden', !mostra);
          if (mostra) n++;
        });
        setCount(n);
      });
    });

    /* ---------- sacola ---------- */
    const numero = shop.dataset.wa;
    const lojaNome = shop.dataset.nome || '';
    const fab = document.querySelector('.cart-fab');
    const painel = document.querySelector('.cart-panel');
    const itensBox = painel?.querySelector('.cart-items');
    const totBox = painel?.querySelector('[data-total]');
    const nBox = fab?.querySelector('.n');
    const goBtn = painel?.querySelector('.go');
    const cart = new Map();

    const render = () => {
      const qtd = [...cart.values()].reduce((a, i) => a + i.q, 0);
      const total = [...cart.values()].reduce((a, i) => a + i.q * i.preco, 0);
      if (nBox) nBox.textContent = qtd;
      if (fab) fab.classList.toggle('show', qtd > 0);
      if (totBox) totBox.textContent = brl(total);

      if (!itensBox) return;
      if (!cart.size) {
        itensBox.innerHTML = '<p class="cart-empty">Sua sacola está vazia.<br>Toque em "Adicionar" em qualquer produto.</p>';
      } else {
        itensBox.innerHTML = [...cart.entries()]
          .map(
            ([nome, i]) => `
          <div class="citem">
            <div><b>${nome}</b><span>${brl(i.preco)} un.</span></div>
            <div class="q">
              <button data-menos="${nome}" aria-label="Remover um">−</button>
              <i>${i.q}</i>
              <button data-mais="${nome}" aria-label="Adicionar um">+</button>
            </div>
          </div>`
          )
          .join('');
      }

      if (goBtn) {
        const linhas = [...cart.entries()]
          .map(([nome, i]) => `• ${i.q}x ${nome} — ${brl(i.preco * i.q)}`)
          .join('\n');
        goBtn.href = cart.size
          ? wa(
              numero,
              `Olá! Quero fechar este pedido na ${lojaNome}:\n${linhas}\n\nTotal: ${brl(total)}`
            )
          : wa(numero, `Olá! Queria ver os produtos da ${lojaNome}.`);
      }
    };

    document.addEventListener('click', (e) => {
      const add = e.target.closest('.add');
      if (add) {
        const card = add.closest('.prod');
        const nome = add.dataset.nome || card?.querySelector('h3')?.textContent?.trim();
        const preco = Number(add.dataset.preco) || 0;
        if (!nome) return;
        const atual = cart.get(nome) || { q: 0, preco };
        atual.q++;
        cart.set(nome, atual);
        add.textContent = 'Na sacola ✓';
        add.classList.add('done');
        setTimeout(() => {
          add.textContent = 'Adicionar';
          add.classList.remove('done');
        }, 1400);
        render();
        return;
      }

      const mais = e.target.closest('[data-mais]');
      if (mais) {
        const i = cart.get(mais.dataset.mais);
        if (i) { i.q++; render(); }
        return;
      }
      const menos = e.target.closest('[data-menos]');
      if (menos) {
        const k = menos.dataset.menos;
        const i = cart.get(k);
        if (i) { i.q--; if (i.q <= 0) cart.delete(k); render(); }
      }
    });

    fab?.addEventListener('click', () => painel?.classList.add('open'));
    painel?.querySelector('.x')?.addEventListener('click', () => painel.classList.remove('open'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') painel?.classList.remove('open');
    });

    render();
    setCount(prods.length);
  }

  /* ==========================================================
     2) AGENDA — 14 dias + horários + resumo
     ========================================================== */
  const ag = document.querySelector('[data-agenda]');
  if (ag) {
    const numero = ag.dataset.wa;
    const nome = ag.dataset.nome || '';
    const horarios = JSON.parse(ag.dataset.horarios || '[]');
    const diasBox = ag.querySelector('[data-dias]');
    const horasBox = ag.querySelector('[data-horas]');
    const servicos = [...ag.querySelectorAll('.svc')];
    const resumo = ag.querySelector('[data-resumo]');
    const cta = ag.querySelector('[data-cta]');
    const sel = { servico: null, dia: null, hora: null };

    /* 14 dias a partir de hoje, pulando domingo */
    const dias = [];
    const hoje = new Date();
    for (let i = 0; dias.length < 14 && i < 21; i++) {
      const d = new Date(hoje);
      d.setDate(hoje.getDate() + i);
      if (d.getDay() === 0) continue;
      dias.push(d);
    }

    if (diasBox) {
      diasBox.innerHTML = dias
        .map((d, idx) => {
          const semana = d.toLocaleDateString('pt-BR', { weekday: 'short' }).replace('.', '');
          const dia = String(d.getDate()).padStart(2, '0');
          const mes = d.toLocaleDateString('pt-BR', { month: 'short' }).replace('.', '');
          const rotulo = idx === 0 ? 'hoje' : idx === 1 ? 'amanhã' : '';
          return `<button class="dia" type="button" data-idx="${idx}" data-data="${d.toISOString()}" aria-pressed="false">
            <span>${semana}</span><b>${dia}</b><em>${rotulo || mes}</em>
          </button>`;
        })
        .join('');
    }

    if (horasBox) {
      horasBox.innerHTML = horarios
        .map(
          (h, i) =>
            `<button class="hora" type="button" data-hora="${h}" aria-pressed="false"${
              i % 7 === 5 ? ' disabled' : ''
            }>${h}</button>`
        )
        .join('');
    }

    const atualizar = () => {
      const pronto = sel.servico && sel.dia && sel.hora;
      if (resumo) {
        resumo.innerHTML = pronto
          ? `<div class="lines">
               <div><span>Serviço</span><b>${sel.servico.nome}</b></div>
               <div><span>Duração</span><b>${sel.servico.dur}</b></div>
               <div><span>Data</span><b>${sel.dia.txt}</b></div>
               <div><span>Horário</span><b>${sel.hora}</b></div>
               <div><span>Valor</span><b>${sel.servico.preco}</b></div>
             </div>`
          : 'Escolha o serviço, o dia e o horário. Leva 20 segundos.';
      }
      if (cta) {
        cta.classList.toggle('dis', !pronto);
        cta.href = pronto
          ? wa(
              numero,
              `Olá! Quero agendar na ${nome}:\nServiço: ${sel.servico.nome}\nData: ${sel.dia.txt}\nHorário: ${sel.hora}\nValor: ${sel.servico.preco}`
            )
          : wa(numero, `Olá! Queria agendar um horário na ${nome}.`);
      }
    };

    ag.addEventListener('click', (e) => {
      const s = e.target.closest('.svc');
      if (s) {
        servicos.forEach((x) => x.setAttribute('aria-pressed', String(x === s)));
        sel.servico = {
          nome: s.dataset.nome,
          dur: s.dataset.dur,
          preco: s.dataset.preco,
        };
        atualizar();
        return;
      }
      const d = e.target.closest('.dia');
      if (d) {
        ag.querySelectorAll('.dia').forEach((x) => x.setAttribute('aria-pressed', String(x === d)));
        const dt = new Date(d.dataset.data);
        sel.dia = {
          txt: dt.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: 'long' }),
        };
        sel.hora = null;
        ag.querySelectorAll('.hora').forEach((x) => x.setAttribute('aria-pressed', 'false'));
        atualizar();
        return;
      }
      const h = e.target.closest('.hora');
      if (h && !h.disabled) {
        ag.querySelectorAll('.hora').forEach((x) => x.setAttribute('aria-pressed', String(x === h)));
        sel.hora = h.dataset.hora;
        atualizar();
      }
    });

    atualizar();
  }

  /* ==========================================================
     3) ORÇAMENTO — configurador em 3 passos + gráfico
     ========================================================== */
  const orc = document.querySelector('[data-orc]');
  if (orc) {
    const numero = orc.dataset.wa;
    const nome = orc.dataset.nome || '';
    const base = Number(orc.dataset.base) || 280;
    const passos = [...orc.querySelectorAll('[data-step]')];
    const priceEl = orc.querySelector('[data-price]');
    const prazoEl = orc.querySelector('[data-prazo]');
    const cta = orc.querySelector('[data-cta]');
    const escolhas = passos.map(() => null);

    /* barras das faixas */
    const barras = [...orc.querySelectorAll('.obar')];
    const precos = barras.map((b) => Number(b.dataset.preco) || 0);
    const max = Math.max(...precos, 1);
    barras.forEach((b) => {
      const fill = b.querySelector('.fill');
      if (fill) fill.style.width = (Number(b.dataset.preco) / max) * 100 + '%';
    });

    const calcular = () => {
      let v = base;
      let prazo = '3 a 5 dias úteis';
      escolhas.forEach((o) => {
        if (!o) return;
        v *= o.fator;
        if (o.prazo) prazo = o.prazo;
      });
      v = Math.round(v / 10) * 10;

      if (priceEl) {
        priceEl.innerHTML = brl(v) + '<small>estimativa para a tiragem escolhida</small>';
      }
      if (prazoEl) prazoEl.textContent = 'Prazo médio: ' + prazo;

      /* destaca a faixa mais próxima do valor calculado */
      let melhor = 0;
      let dist = Infinity;
      precos.forEach((p, i) => {
        const d = Math.abs(p - v);
        if (d < dist) { dist = d; melhor = i; }
      });
      barras.forEach((b, i) => b.classList.toggle('on', i === melhor));

      if (cta) {
        const txt = escolhas
          .map((o, i) => (o ? `${passos[i]?.dataset.titulo}: ${o.label}` : null))
          .filter(Boolean)
          .join('\n');
        cta.href = wa(
          numero,
          `Olá! Quero um orçamento na ${nome}:\n${txt || 'Quero entender as opções.'}\n\nEstimativa pelo site: ${brl(v)}`
        );
      }
    };

    passos.forEach((passo, i) => {
      passo.addEventListener('click', (e) => {
        const opt = e.target.closest('.opt');
        if (!opt) return;
        passo.querySelectorAll('.opt').forEach((o) => o.setAttribute('aria-pressed', String(o === opt)));
        passo.querySelector('h3')?.classList.add('done');
        escolhas[i] = {
          label: opt.dataset.label || opt.querySelector('b')?.textContent?.trim(),
          fator: Number(opt.dataset.fator) || 1,
          prazo: opt.dataset.prazo || null,
        };
        calcular();
      });
    });

    calcular();
  }
})();
