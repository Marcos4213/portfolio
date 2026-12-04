/* Vitrine com sacola e pedido no WhatsApp, para as demos de loja (autopeças, tintas, materiais).
   Sem backend: a sacola fica no localStorage e o pedido vai escrito para o WhatsApp. */
export const WHATSAPP = '5511913221587';
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
export const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function brl(n) {
  const v = Number(n) || 0;
  return v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
export function img(base, alt = '', sizes = '(min-width:900px) 25vw, 50vw', extra = 'loading="lazy" decoding="async"') {
  return `<img src="${base}-800.webp" srcset="${base}-800.webp 800w, ${base}-1600.webp 1600w" sizes="${sizes}" alt="${esc(alt)}" width="800" height="600" ${extra}>`;
}
export function bindWa(root = document) {
  $$('[data-wa]', root).forEach((a) => { a.href = wa(a.dataset.wa); a.target = '_blank'; a.rel = 'noopener'; });
}
let toastT;
export function toast(txt) {
  let t = $('.vt-toast');
  if (!t) { t = document.createElement('div'); t.className = 'vt-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
  t.textContent = txt; t.classList.add('on');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600);
}

/**
 * cfg: { chave, loja, atendente, pixDesc (0.05), entregaTxt, retiradaTxt, extraLabel, extraPlaceholder, extraValor() , rodapeMsg }
 */
export function criarSacola(cfg) {
  const key = cfg.chave;
  let st = { itens: [], nome: '', entrega: 'retirar', bairro: '', extra: '' };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch (_) { /* vazio */ }
  const ouvintes = [];
  const salvar = () => { try { localStorage.setItem(key, JSON.stringify(st)); } catch (_) { /* privado */ } ouvintes.forEach((f) => f()); };
  const api = {
    get: () => st,
    onChange: (f) => ouvintes.push(f),
    add(item, qtd = 1) {
      const k = item.id + (item.var ? '|' + item.var : '');
      const ex = st.itens.find((i) => i.k === k);
      if (ex) ex.qtd += qtd; else st.itens.push({ k, id: item.id, nome: item.nome, var: item.var || '', preco: item.preco, foto: item.foto || '', qtd, un: item.un || '' });
      salvar();
    },
    qtd(k, d) { const i = st.itens.find((x) => x.k === k); if (!i) return; i.qtd += d; if (i.qtd <= 0) st.itens = st.itens.filter((x) => x.k !== k); salvar(); },
    limpar() { st.itens = []; salvar(); },
    set(patch) { st = { ...st, ...patch }; salvar(); },
    total: () => st.itens.reduce((s, i) => s + i.preco * i.qtd, 0),
    n: () => st.itens.reduce((s, i) => s + i.qtd, 0),
    mensagem() {
      const linhas = st.itens.map((i) => `• ${i.qtd}x ${i.nome}${i.var ? ` (${i.var})` : ''} — ${brl(i.preco * i.qtd)}`).join('\n');
      const tot = api.total();
      const pix = cfg.pixDesc ? `\nNo Pix (${Math.round(cfg.pixDesc * 100)}% off): ${brl(tot * (1 - cfg.pixDesc))}` : '';
      const ent = st.entrega === 'entregar' ? `Entrega${st.bairro ? ` no bairro ${st.bairro}` : ''}` : 'Vou retirar na loja';
      const extra = (cfg.extraValor ? cfg.extraValor() : st.extra) || '';
      return `Oi, ${cfg.atendente}! Pedido pelo site da ${cfg.loja}:\n${linhas}\nTotal: ${brl(tot)}${pix}\n${extra ? `${cfg.extraLabel}: ${extra}\n` : ''}${ent}.\nNome: ${st.nome}\n${cfg.rodapeMsg || 'Pode confirmar se tem tudo?'}`;
    },
  };
  montarGaveta(api, cfg);
  return api;
}

function montarGaveta(api, cfg) {
  const bg = document.createElement('div'); bg.className = 'vt-bg';
  const dr = document.createElement('aside'); dr.className = 'vt-drawer'; dr.setAttribute('role', 'dialog'); dr.setAttribute('aria-label', 'Sua sacola'); dr.setAttribute('aria-hidden', 'true');
  document.body.append(bg, dr);
  const abrir = (on) => {
    bg.classList.toggle('on', on); dr.classList.toggle('on', on); dr.setAttribute('aria-hidden', String(!on));
    document.documentElement.style.overflow = on ? 'hidden' : '';
    if (on) setTimeout(() => dr.querySelector('.vt-x')?.focus(), 50);
  };
  api.abrir = abrir;
  bg.addEventListener('click', () => abrir(false));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(false); });
  $$('[data-sacola]').forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); abrir(true); }));
  const pintar = () => {
    const st = api.get();
    $$('[data-sacola-n]').forEach((el) => { el.textContent = api.n() || ''; el.dataset.n = api.n(); });
    const tot = api.total();
    dr.innerHTML = `<header><strong>Sua sacola</strong><button type="button" class="vt-x" aria-label="Fechar">✕</button></header>
      <div class="vt-lista">${st.itens.length ? st.itens.map((i) => `
        <div class="vt-item">${i.foto ? `<img src="${i.foto}-800.webp" alt="" width="64" height="64" loading="lazy">` : '<span></span>'}
          <div><b>${esc(i.nome)}</b>${i.var ? `<small>${esc(i.var)}</small>` : ''}<em>${brl(i.preco)}${i.un ? ` / ${esc(i.un)}` : ''}</em></div>
          <div class="vt-q"><button type="button" data-k="${esc(i.k)}" data-d="-1" aria-label="Tirar um">−</button><span>${i.qtd}</span><button type="button" data-k="${esc(i.k)}" data-d="1" aria-label="Pôr mais um">+</button></div>
        </div>`).join('') : `<p class="vt-vazio">${esc(cfg.vazio || 'Sua sacola está vazia. Escolha um produto e ele aparece aqui.')}</p>`}</div>
      ${st.itens.length ? `<footer>
        <div class="vt-tot"><span>Total</span><b>${brl(tot)}</b></div>
        ${cfg.pixDesc ? `<div class="vt-pix">No Pix: <b>${brl(tot * (1 - cfg.pixDesc))}</b></div>` : ''}
        <label class="vt-f"><span>Seu nome</span><input id="vt-nome" autocomplete="given-name" value="${esc(st.nome)}" placeholder="Como podemos te chamar"></label>
        ${cfg.extraLabel && !cfg.extraValor ? `<label class="vt-f"><span>${esc(cfg.extraLabel)}</span><input id="vt-extra" value="${esc(st.extra)}" placeholder="${esc(cfg.extraPlaceholder || '')}"></label>` : ''}
        ${cfg.extraValor && cfg.extraValor() ? `<p class="vt-extra">${esc(cfg.extraLabel)}: <b>${esc(cfg.extraValor())}</b></p>` : ''}
        <div class="vt-ent" role="radiogroup" aria-label="Entrega">
          <label><input type="radio" name="vt-ent" value="retirar" ${st.entrega !== 'entregar' ? 'checked' : ''}> ${esc(cfg.retiradaTxt || 'Retirar na loja')}</label>
          <label><input type="radio" name="vt-ent" value="entregar" ${st.entrega === 'entregar' ? 'checked' : ''}> ${esc(cfg.entregaTxt || 'Receber em casa')}</label>
        </div>
        ${st.entrega === 'entregar' ? `<label class="vt-f"><span>Bairro</span><input id="vt-bairro" value="${esc(st.bairro)}" placeholder="${esc(cfg.bairroPlaceholder || 'Seu bairro')}"></label>` : ''}
        <a class="vt-enviar" id="vt-enviar" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg> Enviar pedido no WhatsApp</a>
        <p class="vt-nota">${esc(cfg.nota || 'O pedido fecha no WhatsApp. O site não cobra nada.')}</p>
      </footer>` : ''}`;
    dr.querySelector('.vt-x').addEventListener('click', () => abrir(false));
    $$('.vt-q button', dr).forEach((b) => b.addEventListener('click', () => api.qtd(b.dataset.k, Number(b.dataset.d))));
    const salvarCampos = () => api.set({ nome: $('#vt-nome', dr)?.value || '', bairro: $('#vt-bairro', dr)?.value || api.get().bairro, extra: $('#vt-extra', dr)?.value ?? api.get().extra });
    ['#vt-nome', '#vt-bairro', '#vt-extra'].forEach((s) => $(s, dr)?.addEventListener('change', salvarCampos));
    $$('input[name="vt-ent"]', dr).forEach((r) => r.addEventListener('change', () => { salvarCampos(); api.set({ entrega: r.value }); }));
    const env = $('#vt-enviar', dr);
    if (env) {
      env.href = wa(api.mensagem());
      env.addEventListener('click', (e) => {
        const nome = $('#vt-nome', dr)?.value.trim();
        st.nome = nome || ''; st.bairro = $('#vt-bairro', dr)?.value || st.bairro; if ($('#vt-extra', dr)) st.extra = $('#vt-extra', dr).value;
        if (!nome) { e.preventDefault(); toast('Coloca seu nome para a gente te chamar no WhatsApp.'); $('#vt-nome', dr)?.focus(); return; }
        env.href = wa(api.mensagem());
        try { localStorage.setItem(cfg.chave, JSON.stringify(st)); } catch (_) { /* ok */ }
      });
    }
  };
  api.onChange(pintar);
  pintar();
}
