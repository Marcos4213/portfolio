/* Kit das demos de loja de roupa.
   WhatsApp: o número vem SÓ de templates/contato.mjs. */
import { WHATSAPP } from '../../templates/contato.mjs';

export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

export function brl(n) {
  const v = Number(n) || 0;
  const d = Math.abs(v % 1) < 0.001 ? 0 : 2;
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: d, maximumFractionDigits: 2 });
}

export function bindWhatsApp(root = document) {
  $$('[data-wa]', root).forEach((a) => {
    a.href = wa(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

export function srcset(base) {
  return {
    src: `${base}-800.webp`,
    srcset: `${base}-800.webp 800w, ${base}-1600.webp 1600w`,
  };
}

export function imgTag(base, alt, sizes = '(min-width:900px) 40vw, 100vw', extra = '') {
  const { src, srcset: ss } = srcset(base);
  return `<img src="${src}" srcset="${ss}" sizes="${sizes}" alt="${esc(alt)}" width="800" height="1067" ${extra}>`;
}

export function esc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
}

/** CEP do oeste da Grande SP e capital, prazos críveis. */
export function fretePorCep(cep, { freteGratisAcima = Infinity, subtotal = 0, entrega = 'entregar' } = {}) {
  if (entrega === 'retirar') {
    return { ok: true, valor: 0, prazo: 'retirada na loja', area: 'retirada', gratis: true };
  }
  const c = String(cep || '').replace(/\D/g, '');
  if (c.length !== 8) return { ok: false, valor: null, msg: 'Digite o CEP com 8 números.' };
  const n = parseInt(c.slice(0, 5), 10);
  let info;
  if (n >= 6000 && n <= 6299) info = { valor: 9.9, prazo: 'até amanhã', area: 'Osasco' };
  else if (n >= 6400 && n <= 6529) info = { valor: 12.9, prazo: '1 a 2 dias úteis', area: 'Barueri' };
  else if (n >= 6300 && n <= 6399) info = { valor: 12.9, prazo: '1 a 2 dias úteis', area: 'Carapicuíba' };
  else if (n >= 6600 && n <= 6699) info = { valor: 14.9, prazo: '1 a 2 dias úteis', area: 'Itapevi' };
  else if (n >= 13200 && n <= 13279) info = { valor: 19.9, prazo: '2 a 3 dias úteis', area: 'Jundiaí' };
  else if (n >= 1000 && n <= 5999) info = { valor: 18.9, prazo: '2 a 3 dias úteis', area: 'São Paulo' };
  else info = { valor: 29.9, prazo: '4 a 6 dias úteis', area: 'demais regiões' };
  if (subtotal >= freteGratisAcima) info = { ...info, valor: 0, gratis: true };
  return { ok: true, ...info };
}

export function formatarCep(v) {
  const d = String(v || '').replace(/\D/g, '').slice(0, 8);
  return d.length > 5 ? d.slice(0, 5) + '-' + d.slice(5) : d;
}

export function mensagemPedido({ loja, vendedora, itens, subtotal, desconto, frete, total, cupom, nome, bairro, entrega, cep, obs, tom }) {
  const linhas = itens.map((i) => `• ${i.qtd}x ${i.nome} — tam. ${i.tamanho}, ${i.corNome} — ${brl(i.preco * i.qtd)}`).join('\n');
  const quem = nome ? (tom === 'giro' ? nome.split(' ')[0] : nome.split(' ')[0]) : '';
  const oi = tom === 'giro'
    ? `Oi${quem ? `, ${quem}` : ''}, é a ${vendedora} do ${loja}.`
    : `Oi${quem ? `, ${quem}` : ''}, aqui é a ${vendedora} da ${loja}.`;
  /* A mensagem é escrita na primeira pessoa do CLIENTE, prontinha para ele só enviar.
     O tom da vendedora aparece na resposta esperada; o texto do cliente segue a voz da loja. */
  const abertura = tom === 'giro'
    ? `Oi, ${vendedora}, é do site do ${loja}. Quero fechar este pedido:`
    : `Oi, ${vendedora}, vim pelo site da ${loja}. Quero este pedido:`;
  const ent = entrega === 'retirar'
    ? (tom === 'giro' ? 'Retirada na loja, no Centro' : 'Retirada na loja, em Alphaville')
    : `Entrega em ${bairro || 'meu bairro'}${cep ? ` (CEP ${formatarCep(cep)})` : ''}`;
  const linhasTotais = [
    `Subtotal: ${brl(subtotal)}`,
    cupom && desconto ? `Cupom ${cupom}: −${brl(desconto)}` : null,
    `Frete: ${frete === 0 ? 'grátis' : brl(frete)}`,
    `Total: ${brl(total)}`,
  ].filter(Boolean);
  return [
    abertura,
    '',
    linhas,
    '',
    ...linhasTotais,
    '',
    nome ? `Nome: ${nome}` : null,
    ent,
    obs ? `Obs.: ${obs}` : null,
    '',
    tom === 'giro' ? 'Pode separar no balcão?' : 'Pode separar para eu provar, ou confirmar o envio?',
  ].filter((v) => v !== null).join('\n');
}

export function mensagemProduto({ vendedora, loja, nomePeca, tamanho, corNome, preco, tom, reserva }) {
  if (tom === 'giro') {
    return `Oi, ${vendedora}, é do site do ${loja}. Quero ${nomePeca}, tamanho ${tamanho}, ${corNome}, por ${brl(preco)}. ${reserva || 'Pode separar no balcão até as 18h?'}`;
  }
  return `Oi, ${vendedora}, vim pelo site da ${loja}. Quero ${nomePeca}, tamanho ${tamanho}, cor ${corNome}, por ${brl(preco)}. ${reserva || 'Pode separar para eu provar?'}`;
}

function load(key, fallback) {
  try {
    const r = JSON.parse(localStorage.getItem(key) || 'null');
    return r && typeof r === 'object' ? r : fallback;
  } catch {
    return fallback;
  }
}

export function criarCarrinho(loja) {
  const key = loja.storageKey;
  const estado = load(key, {
    itens: [],
    cupom: '',
    cep: '',
    entrega: 'retirar',
    nome: '',
    bairro: '',
    obs: '',
  });
  const listeners = new Set();
  const emit = () => {
    localStorage.setItem(key, JSON.stringify(estado));
    listeners.forEach((fn) => fn(api));
  };

  const acharCupom = (code) => {
    const c = String(code || '').trim().toUpperCase();
    return loja.cupons[c] ? { code: c, ...loja.cupons[c] } : null;
  };

  const totais = () => {
    const subtotal = estado.itens.reduce((s, i) => s + i.preco * i.qtd, 0);
    const cup = acharCupom(estado.cupom);
    let desconto = 0;
    let cupomMsg = '';
    if (estado.cupom && !cup) cupomMsg = 'Esse código não está válido.';
    else if (cup && subtotal < (cup.min || 0)) {
      cupomMsg = `Esse cupom vale a partir de ${brl(cup.min)}.`;
    } else if (cup) {
      desconto = cup.tipo === 'pct' ? subtotal * (cup.valor / 100) : cup.valor;
      if (desconto > subtotal) desconto = subtotal;
      cupomMsg = cup.label || 'Cupom aplicado.';
    }
    const base = Math.max(0, subtotal - desconto);
    const fr = fretePorCep(estado.cep, {
      freteGratisAcima: loja.freteGratisAcima,
      subtotal: base,
      entrega: estado.entrega,
    });
    const frete = fr.ok ? fr.valor : 0;
    return { subtotal, desconto, frete, total: base + (fr.ok ? fr.valor : 0), nItens: estado.itens.reduce((s, i) => s + i.qtd, 0), freteInfo: fr, cupomMsg, cupomOk: !!(cup && desconto) };
  };

  const api = {
    loja,
    get: () => estado,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    totais,
    add(item) {
      const igual = estado.itens.find((i) => i.id === item.id && i.tamanho === item.tamanho && i.cor === item.cor);
      const max = item.max ?? 8;
      if (igual) igual.qtd = Math.min(max, igual.qtd + (item.qtd || 1));
      else estado.itens.push({ ...item, qtd: item.qtd || 1, max });
      emit();
      return api;
    },
    setQty(index, qtd) {
      const it = estado.itens[index];
      if (!it) return;
      const n = Math.max(1, Math.min(it.max || 8, Number(qtd) || 1));
      it.qtd = n;
      emit();
    },
    setVar(index, patch) {
      const it = estado.itens[index];
      if (!it) return;
      Object.assign(it, patch);
      emit();
    },
    remove(index) {
      estado.itens.splice(index, 1);
      emit();
    },
    setCupom(code) {
      const c = String(code || '').trim().toUpperCase();
      if (estado.cupom === c) return totais();
      estado.cupom = c;
      emit();
      return totais();
    },
    setCep(cep) {
      const c = String(cep || '').replace(/\D/g, '').slice(0, 8);
      if (estado.cep === c) return totais();
      estado.cep = c;
      emit();
      return totais();
    },
    setEntrega(v) { if (estado.entrega === v) return; estado.entrega = v; emit(); },
    setCliente(p, { silent = false } = {}) {
      let mudou = false;
      for (const k of Object.keys(p)) {
        if (estado[k] !== p[k]) { estado[k] = p[k]; mudou = true; }
      }
      if (mudou && !silent) emit();
    },
    limpar() { estado.itens = []; emit(); },
    mensagem() {
      const t = totais();
      return mensagemPedido({
        loja: loja.nome,
        vendedora: loja.vendedora,
        itens: estado.itens,
        subtotal: t.subtotal,
        desconto: t.desconto,
        frete: t.frete,
        total: t.total,
        cupom: t.cupomOk ? estado.cupom : '',
        nome: estado.nome,
        bairro: estado.bairro,
        entrega: estado.entrega,
        cep: estado.cep,
        obs: estado.obs,
        tom: loja.tom,
      });
    },
  };
  return api;
}

export function toast(txt) {
  let el = document.querySelector('.toast');
  if (!el) {
    el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = txt;
  el.classList.add('on');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('on'), 2400);
}

export function smooth() {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) return null;
  gsap.registerPlugin(ScrollTrigger);
  if (reduce || !window.Lenis) return null;
  const lenis = new window.Lenis({ duration: 1.12, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (id.length > 1 && $(id)) { e.preventDefault(); lenis.scrollTo(id, { offset: -70 }); }
  }));
  return lenis;
}

export function reveals() {
  const els = $$('[data-reveal]');
  if (reduce) { els.forEach((e) => e.classList.add('is-in')); return; }
  const io = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { rootMargin: '0px 0px -12% 0px' });
  els.forEach((e) => {
    if (e.parentElement?.hasAttribute('data-stagger')) {
      const idx = [...e.parentElement.children].indexOf(e);
      e.style.setProperty('--d', `${idx * 90}ms`);
    }
    io.observe(e);
  });
}

export function wordsOnScroll() {
  if (!window.gsap) return;
  $$('[data-words]').forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
    if (reduce) return;
    window.gsap.fromTo(el.querySelectorAll('.w'), { opacity: 0.14 }, {
      opacity: 1, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: true },
    });
  });
}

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

export function header(sel = '.hd') {
  const h = $(sel); if (!h) return;
  const on = () => h.classList.toggle('is-scrolled', scrollY > 16);
  addEventListener('scroll', on, { passive: true }); on();
}

export function year() { $$('[data-year]').forEach((e) => { e.textContent = new Date().getFullYear(); }); }

export function boot() {
  bindWhatsApp(); reveals(); counters(); header(); year();
  const lenis = window.gsap ? smooth() : null;
  if (window.gsap) wordsOnScroll();
  return lenis;
}
