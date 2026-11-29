import { boot, $, $$, wa, reduce, sendWhatsApp, brl } from '../../_kit/kit.js?v=1';
/* path fix: from 1/js to _kit is ../_kit — adjust below if needed */

const FAV_KEY = 'patio-oeste-favs';
const state = {
  cars: [],
  filters: { q:'', marca:'', categoria:'', preco:'', ano:'', km:'', cambio:'', combustivel:'', cor:'', condicao:'' },
  sort: 'destaque',
  favs: new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')),
  compare: [],
  car: null,
};

const priceOf = (c) => c.precoPromo || c.preco;
const fmtKm = (n) => n === 0 ? '0 km' : n.toLocaleString('pt-BR') + ' km';
const carUrl = (c) => `${location.origin}${location.pathname}#carro/${c.id}`;
const imgOf = (c, i=0, small=false) => {
  const f = c.fotos[i % c.fotos.length];
  return small ? (f.src800 || f.src) : f.src;
};
const altOf = (c, i=0) => (c.alt && c.alt[i]) || `${c.marca} ${c.modelo} ${c.ano}`;

function waMsg(c, intent='proposta', extra='') {
  const preco = brl(priceOf(c));
  const nome = `${c.marca} ${c.modelo} ${c.versao} ${c.ano}`;
  const link = carUrl(c);
  const base = {
    testdrive: `Olá! Vi no site da Pátio Oeste o ${nome}, ${c.cor.toLowerCase()}, por ${preco}. Quero agendar um test-drive em Alphaville. ${link}`,
    financiar: `Olá! Vi o ${nome} por ${preco}. Quero simular o financiamento e entender a parcela e o CET. ${link}`,
    usado: `Olá! Tenho interesse no ${nome} (${preco}). Quero avaliar meu usado como entrada e receber uma proposta. ${link}`,
    proposta: `Olá! Vi no site da Pátio Oeste o ${nome}, ${c.cor.toLowerCase()}, por ${preco} e quero falar com o consultor sobre este carro. ${link}`,
  };
  let msg = base[intent] || base.proposta;
  if (extra) msg += `\n\n${extra}`;
  return msg;
}

function saveFavs() {
  localStorage.setItem(FAV_KEY, JSON.stringify([...state.favs]));
}

function passes(c) {
  const f = state.filters;
  const q = f.q.trim().toLowerCase();
  if (q) {
    const blob = `${c.marca} ${c.modelo} ${c.versao} ${c.cor} ${c.categoria} ${c.combustivel} ${c.cambio} ${c.condicao}`.toLowerCase();
    if (!blob.includes(q)) return false;
  }
  if (f.marca && c.marca !== f.marca) return false;
  if (f.categoria && c.categoria !== f.categoria) return false;
  if (f.cambio && c.cambio !== f.cambio) return false;
  if (f.combustivel && c.combustivel !== f.combustivel) return false;
  if (f.cor && c.cor !== f.cor) return false;
  if (f.condicao && c.condicao !== f.condicao) return false;
  if (f.ano && c.ano < +f.ano) return false;
  if (f.km === '20000' && c.km > 20000) return false;
  if (f.km === '40000' && c.km > 40000) return false;
  if (f.km === '60000' && c.km > 60000) return false;
  const p = priceOf(c);
  if (f.preco === '120' && p > 120000) return false;
  if (f.preco === '120-180' && (p < 120000 || p > 180000)) return false;
  if (f.preco === '180' && p < 180000) return false;
  return true;
}

function sorted(list) {
  const arr = list.slice();
  switch (state.sort) {
    case 'preco-asc': arr.sort((a,b)=>priceOf(a)-priceOf(b)); break;
    case 'preco-desc': arr.sort((a,b)=>priceOf(b)-priceOf(a)); break;
    case 'km': arr.sort((a,b)=>a.km-b.km); break;
    case 'ano': arr.sort((a,b)=>b.ano-a.ano || a.km-b.km); break;
    default: arr.sort((a,b)=> (b.destaque|0)-(a.destaque|0) || (b.precoPromo?1:0)-(a.precoPromo?1:0) || priceOf(a)-priceOf(b));
  }
  return arr;
}

function priceHTML(c) {
  if (c.precoPromo) return `<s>${brl(c.preco)}</s>${brl(c.precoPromo)}`;
  return brl(c.preco);
}
function badges(c) {
  let h = '';
  if (c.precoPromo) h += `<span class="badge badge-oferta">Oferta até ${fmtDate(c.ofertaAte)}</span>`;
  else if (c.condicao === 'Zero km') h += `<span class="badge badge-zero">Zero km</span>`;
  else h += `<span class="badge badge-semi">Seminovo</span>`;
  return h;
}
function fmtDate(iso) {
  if (!iso) return '';
  const [y,m,d] = iso.split('-');
  return `${d}/${m}/${y}`;
}

function card(c) {
  const pressed = state.favs.has(c.id) ? 'true' : 'false';
  const cmp = state.compare.includes(c.id) ? 'true' : 'false';
  return `<article class="vcard" data-id="${c.id}">
    ${badges(c)}
    <button class="fav" type="button" aria-label="Favoritar ${c.modelo}" aria-pressed="${pressed}" data-fav="${c.id}">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="${pressed==='true'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.8"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-7 10-7 10z"/></svg>
    </button>
    <button class="cmpadd" type="button" aria-label="Comparar ${c.modelo}" aria-pressed="${cmp}" data-cmp="${c.id}">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 18V8M10 18V4M16 18v-6M22 18V10"/></svg>
    </button>
    <div class="ph" data-open="${c.id}"><img src="${imgOf(c,0,true)}" alt="${altOf(c,0)}" loading="lazy" width="800" height="600"></div>
    <div class="bd">
      <h3>${c.marca} ${c.modelo} ${c.versao}</h3>
      <p class="meta">${c.ano} · ${fmtKm(c.km)} · ${c.cambio} · ${c.combustivel} · ${c.cor}</p>
      <p class="pr">${priceHTML(c)}</p>
      <div class="acts">
        <button class="btn btn-dark" type="button" data-open="${c.id}">Ver ficha</button>
        <a class="btn btn-wa" data-wa-car="${c.id}" data-intent="testdrive" target="_blank" rel="noopener">Test-drive</a>
      </div>
    </div>
  </article>`;
}

function renderGrid() {
  const list = sorted(state.cars.filter(passes));
  const box = $('#grid');
  box.innerHTML = list.length ? list.map(card).join('') : `<div class="empty"><p>Nenhum carro com esses filtros. O consultor pode ajudar a achar outra combinação — ou limpe os filtros.</p></div>`;
  const n = $('#count');
  if (n) n.textContent = `${list.length} ${list.length===1?'carro':'carros'}`;
  bindCards(box);
}

function renderOffers() {
  const offers = state.cars.filter(c => c.precoPromo || (c.destaque && c.condicao==='Zero km')).slice(0,3);
  const box = $('#oferta-grid');
  if (!box) return;
  box.innerHTML = offers.map(c => `<a class="ocar" href="#carro/${c.id}">
    ${badges(c)}
    <div class="ph"><img src="${imgOf(c,0,true)}" alt="${altOf(c,0)}" loading="lazy" width="800" height="500"></div>
    <div class="bd">
      <h3>${c.marca} ${c.modelo} ${c.versao}</h3>
      <p class="meta">${c.ano} · ${fmtKm(c.km)} · ${c.cambio}</p>
      <p class="pr">${priceHTML(c)}</p>
    </div>
  </a>`).join('');
}

function fillFilters() {
  const uniq = (k) => [...new Set(state.cars.map(c=>c[k]))].sort();
  const set = (id, arr, label) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = `<option value="">${label}</option>` + arr.map(v=>`<option>${v}</option>`).join('');
  };
  set('f-marca', uniq('marca'), 'Todas as marcas');
  set('f-categoria', uniq('categoria'), 'Todas');
  set('f-cambio', uniq('cambio'), 'Todos');
  set('f-combustivel', uniq('combustivel'), 'Todos');
  set('f-cor', uniq('cor'), 'Todas');
  set('f-condicao', uniq('condicao'), 'Todas');
  const opts = state.cars.map(c=>`<option value="${c.id}">${c.marca} ${c.modelo} ${c.versao} ${c.ano}</option>`).join('');
  const td = $('#td-car');
  if (td) td.innerHTML = `<option value="">Quero ajuda para escolher</option>` + opts;
  const tu = $('#td-car-usado');
  if (tu) tu.innerHTML = `<option value="">Ainda estou olhando</option>` + opts;
}

function bindCards(root=document) {
  root.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => openCar(el.dataset.open)));
  root.querySelectorAll('[data-fav]').forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toggleFav(el.dataset.fav); }));
  root.querySelectorAll('[data-cmp]').forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toggleCmp(el.dataset.cmp); }));
  root.querySelectorAll('[data-wa-car]').forEach(a => {
    const c = byId(a.dataset.waCar);
    if (!c) return;
    a.href = wa(waMsg(c, a.dataset.intent || 'proposta'));
    a.target='_blank'; a.rel='noopener';
  });
}

function byId(id){ return state.cars.find(c=>c.id===id); }

function toggleFav(id){
  if (state.favs.has(id)) state.favs.delete(id); else state.favs.add(id);
  saveFavs(); updateCounts(); renderGrid();
}
function toggleCmp(id){
  const i = state.compare.indexOf(id);
  if (i>=0) state.compare.splice(i,1);
  else if (state.compare.length>=3) return alert('Dá para comparar até 3 carros. Tire um para incluir outro.');
  else state.compare.push(id);
  renderCompare(); renderGrid();
}
function updateCounts(){
  const f=$('.fav-count'), c=$('.cmp-count');
  if (f){ f.textContent=state.favs.size; f.classList.toggle('on', state.favs.size>0); }
  if (c){ c.textContent=state.compare.length; c.classList.toggle('on', state.compare.length>0); }
}
function renderCompare(){
  const bar = $('#compare-bar');
  if (!bar) return;
  bar.classList.toggle('on', state.compare.length>0);
  const slot = $('#compare-items');
  slot.innerHTML = state.compare.map(id => {
    const c=byId(id); if(!c) return '';
    return `<div class="citem"><img src="${imgOf(c,0,true)}" alt=""><span>${c.marca} ${c.modelo}</span><button type="button" class="icon-btn" data-rm="${id}" aria-label="Tirar da comparação" style="width:28px;height:28px;background:transparent;border-color:#3A424C;color:#fff">×</button></div>`;
  }).join('');
  slot.querySelectorAll('[data-rm]').forEach(b=>b.addEventListener('click',()=>toggleCmp(b.dataset.rm)));
  updateCounts();
}

function openCar(id){
  const c = byId(id); if(!c) return;
  state.car = c;
  if (location.hash !== `#carro/${id}`) history.pushState({car:id}, '', `#carro/${id}`);
  const el = $('#detail');
  el.classList.add('on');
  document.body.style.overflow='hidden';
  renderDetail(c);
  el.scrollTop = 0;
}
function closeCar(){
  $('#detail').classList.remove('on');
  document.body.style.overflow='';
  state.car = null;
  if (location.hash.startsWith('#carro/')) history.pushState({}, '', location.pathname + location.search);
}

function renderDetail(c){
  const el = $('#detail-body');
  const thumbs = c.fotos.map((f,i)=>`<button type="button" class="${i===0?'on':''}" data-g="${i}" aria-label="Foto ${i+1}"><img src="${f.src800||f.src}" alt="${altOf(c,i)}"></button>`).join('');
  const specs = [
    ['Ano modelo', c.modeloAno],['Quilometragem', fmtKm(c.km)],['Câmbio', c.cambio],
    ['Combustível', c.combustivel],['Cor', c.cor],['Categoria', c.categoria],
    ['Condição', c.condicao],['Motor', c.motor],['Portas', c.portas],['Lugares', c.lugares],
  ].map(([k,v])=>`<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  const chips = (c.opcionais||[]).map(o=>`<li>${o}</li>`).join('');
  el.innerHTML = `
    <div class="wrap detail-grid">
      <div class="gallery">
        <div class="main"><img id="g-main" src="${imgOf(c,0)}" alt="${altOf(c,0)}"></div>
        <div class="thumbs">${thumbs}</div>
      </div>
      <div class="d-info">
        ${badges(c)}
        <h1 class="display" id="d-title">${c.marca} ${c.modelo} <em>${c.versao}</em></h1>
        <p class="meta">${c.ano} · ${fmtKm(c.km)} · ${c.cambio} · ${c.combustivel} · ${c.cor}</p>
        <p class="pr">${priceHTML(c)}</p>
        <p class="lead">${c.descricao}</p>
        <div class="d-actions">
          <a class="btn btn-wa" id="d-td" target="_blank" rel="noopener">Quero este no test-drive</a>
          <a class="btn btn-dark" id="d-fin" target="_blank" rel="noopener">Simular parcela</a>
          <a class="btn btn-line" id="d-usado" target="_blank" rel="noopener">Avaliar meu usado</a>
          <button class="btn btn-line" type="button" data-cmp="${c.id}" id="d-cmp">Comparar</button>
        </div>
        <dl class="specs">${specs}</dl>
        <h3 class="display" style="font-size:1.4rem;margin:8px 0">Opcionais</h3>
        <ul class="chips">${chips}</ul>
        <div class="hist">
          <h3 class="display" style="font-size:1.35rem;margin-bottom:8px">Histórico e procedência</h3>
          <p>${c.historico}</p>
        </div>
        <div class="sim-box" id="sim-box">
          <h3>Simule a parcela deste carro</h3>
          <p class="sim-note" style="margin:0 0 10px">É uma simulação para conversar. A parcela final e o CET saem da análise de crédito — a gente não promete aprovação.</p>
          <div class="sim-grid">
            <label class="field"><span>Valor do carro</span><input id="s-valor" type="number" value="${priceOf(c)}"></label>
            <label class="field"><span>Entrada (R$)</span><input id="s-entrada" type="number" value="${Math.round(priceOf(c)*0.2)}"></label>
            <label class="field"><span>Parcelas</span>
              <select id="s-n">${[12,24,36,48,60].map(n=>`<option ${n===36?'selected':''}>${n}</option>`).join('')}</select>
            </label>
            <label class="field"><span>Taxa a.m. (%)</span><input id="s-taxa" type="number" step="0.01" value="1.79"></label>
          </div>
          <div class="sim-out" id="s-out"></div>
          <p class="sim-note">CET estimado inclui IOF ilustrativo de 0,38% sobre o valor financiado e custo de cadastro de R$ 890. Valores de demonstração, sujeitos à análise de crédito. O CET final pode ser diferente.</p>
          <a class="btn btn-wa" id="s-wa" target="_blank" rel="noopener" style="margin-top:12px">Mandar esta simulação no WhatsApp</a>
        </div>
      </div>
    </div>`;
  el.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
    el.querySelectorAll('[data-g]').forEach(x=>x.classList.toggle('on', x===b));
    const i=+b.dataset.g;
    $('#g-main').src = imgOf(c,i);
    $('#g-main').alt = altOf(c,i);
  }));
  $('#d-td').href = wa(waMsg(c,'testdrive'));
  $('#d-fin').href = '#sim-box';
  $('#d-fin').addEventListener('click', ev => { ev.preventDefault(); $('#sim-box').scrollIntoView({behavior:'smooth',block:'start'}); });
  $('#d-usado').href = wa(waMsg(c,'usado'));
  $('#d-cmp').addEventListener('click', () => toggleCmp(c.id));
  const run = () => updateSim(c);
  ['s-valor','s-entrada','s-n','s-taxa'].forEach(id => $('#'+id).addEventListener('input', run));
  run();
}

function pmt(pv, i, n){
  if (n<=0) return 0;
  if (i<=0) return pv/n;
  const f = Math.pow(1+i,n);
  return pv * i * f / (f-1);
}
function irrMonthly(financed, parcela, n, upfrontFee){
  // CF0 = financed - upfrontFee? Customer borrows `financed` but pays fees now, so net = financed - fees, then n payments
  const net = financed - upfrontFee; // amount effectively received vs paid
  // We want rate r monthly such that NPV = -net + sum parcela/(1+r)^t = 0? 
  // Standard CET: at t0 customer gets the car (financed) and pays fees; pays n installments.
  // IRR on: t0 = +financed - fees? Better: t0 = -(financed) wait.
  // Bank perspective vs client: CET is the total effective cost for the client.
  // Cash flow client: t0: +financed (the credit) - fees (paid now) - actually they get the car worth price, pay down, pay fees, then installments.
  // Simple approach used by many simulators: CF0 = financed - fees (net credit), CF1..n = -parcela, solve IRR, annualize.
  let lo=0, hi=1;
  const npv = (r) => {
    let s = financed - upfrontFee;
    for (let t=1;t<=n;t++) s -= parcela / Math.pow(1+r,t);
    return s;
  };
  // We need npv=0 but CF0 should be negative cost... Let's invert:
  // Client pays fees now and n parcelas, receives financed. npv_client(r) = (financed-fees) - sum parcela/(1+r)^t
  // Find r where this is 0.
  if (npv(0) <= 0) return 0;
  for (let k=0;k<40;k++){
    const mid=(lo+hi)/2;
    if (npv(mid)>0) lo=mid; else hi=mid;
  }
  return (lo+hi)/2;
}

function updateSim(c){
  const valor = +$('#s-valor').value || 0;
  const entrada = Math.min(+$('#s-entrada').value || 0, valor);
  const n = +$('#s-n').value || 36;
  const taxa = (+$('#s-taxa').value || 0)/100;
  const financed = Math.max(0, valor-entrada);
  const fee = 890 + financed*0.0038;
  const parcela = pmt(financed, taxa, n);
  const total = parcela*n + entrada + fee;
  const r = irrMonthly(financed, parcela, n, fee);
  const cetAno = (Math.pow(1+r,12)-1)*100;
  $('#s-out').innerHTML = `
    <small>Parcela estimada em ${n}x</small>
    <b>${brl(Math.round(parcela))}</b>
    <p class="cet">Valor financiado ${brl(Math.round(financed))} · Total aproximado ${brl(Math.round(total))} (com entrada e custos ilustrativos)<br>
    CET estimado: ${cetAno.toFixed(2).replace('.',',')}% a.a. · Taxa informada ${ (taxa*100).toFixed(2).replace('.',',') }% a.m.</p>`;
  const extra = `Simulação que eu montei no site: valor ${brl(valor)}, entrada ${brl(entrada)}, ${n}x de ${brl(Math.round(parcela))}, taxa ${ (taxa*100).toFixed(2).replace('.',',') }% a.m., CET estimado ${cetAno.toFixed(2).replace('.',',')}% a.a.`;
  $('#s-wa').href = wa(waMsg(c,'financiar', extra));
}

function openCompareModal(){
  if (state.compare.length<2){ alert('Escolha pelo menos 2 carros para comparar.'); return; }
  const cars = state.compare.map(byId).filter(Boolean);
  const fields = [
    ['Carro', c=>`${c.marca} ${c.modelo}`],
    ['Versão', c=>c.versao],
    ['Ano', c=>c.ano],
    ['Preço', c=>brl(priceOf(c))],
    ['Km', c=>fmtKm(c.km)],
    ['Câmbio', c=>c.cambio],
    ['Combustível', c=>c.combustivel],
    ['Cor', c=>c.cor],
    ['Categoria', c=>c.categoria],
    ['Condição', c=>c.condicao],
    ['Motor', c=>c.motor],
  ];
  const head = `<tr><th></th>${cars.map(c=>`<th>${c.marca} ${c.modelo}<br><img src="${imgOf(c,0,true)}" alt="${altOf(c)}" style="width:100%;height:80px;object-fit:cover;border-radius:8px;margin-top:6px"></th>`).join('')}</tr>`;
  const rows = fields.map(([k,fn])=>`<tr><th>${k}</th>${cars.map(c=>`<td>${fn(c)}</td>`).join('')}</tr>`).join('');
  const acts = `<tr><th></th>${cars.map(c=>`<td><a class="btn btn-wa" href="${wa(waMsg(c,'testdrive'))}" target="_blank" rel="noopener">Test-drive</a></td>`).join('')}</tr>`;
  const html = `<div class="wrap" style="padding:24px 0 48px;overflow:auto">
    <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:16px">
      <h2 class="display" style="font-size:2rem">Comparador</h2>
      <button class="btn btn-line" type="button" id="cmp-close">Fechar</button>
    </div>
    <div style="overflow:auto"><table style="width:100%;border-collapse:collapse;min-width:640px;background:var(--cream);border-radius:16px;overflow:hidden">
      ${head}${rows}${acts}
    </table></div>
    <p class="sim-note">Compare o que importa: preço, km, câmbio e condição. No test-drive a diferença aparece de verdade. Estoque fictício de demonstração.</p>
  </div>`;
  const box = $('#cmp-modal');
  box.innerHTML = html;
  box.classList.add('on');
  box.style.cssText = 'position:fixed;inset:0;z-index:70;background:var(--paper);overflow:auto';
  $('#cmp-close').onclick = () => { box.classList.remove('on'); box.innerHTML=''; box.style.cssText=''; };
}

function bindFilters(){
  const map = {
    'f-q':'q','f-marca':'marca','f-categoria':'categoria','f-preco':'preco','f-ano':'ano',
    'f-km':'km','f-cambio':'cambio','f-combustivel':'combustivel','f-cor':'cor','f-condicao':'condicao','f-sort':'sort'
  };
  Object.entries(map).forEach(([id,key])=>{
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener('input', () => {
      if (key==='sort') state.sort = el.value;
      else state.filters[key] = el.value;
      renderGrid();
    });
    el.addEventListener('change', () => {
      if (key==='sort') state.sort = el.value;
      else state.filters[key] = el.value;
      renderGrid();
    });
  });
  $('#f-clear')?.addEventListener('click', () => {
    Object.keys(state.filters).forEach(k=>state.filters[k]='');
    state.sort='destaque';
    $$('#filtros select, #filtros input').forEach(el=>el.value = el.id==='f-sort'?'destaque':'');
    renderGrid();
  });
  $('#hero-search')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = $('#hero-q').value || '';
    state.filters.q = q;
    const fq = $('#f-q'); if (fq) fq.value = q;
    document.querySelector('#estoque')?.scrollIntoView({behavior:'smooth'});
    renderGrid();
  });
  $('#fav-btn')?.addEventListener('click', () => {
    if (!state.favs.size){ document.querySelector('#estoque')?.scrollIntoView({behavior:'smooth'}); return; }
    state.filters = { q:'', marca:'', categoria:'', preco:'', ano:'', km:'', cambio:'', combustivel:'', cor:'', condicao:'' };
    $$('#filtros select, #filtros input').forEach(el=>el.value='');
    const list = state.cars.filter(c=>state.favs.has(c.id));
    $('#grid').innerHTML = list.map(card).join('') || `<div class="empty"><p>Você ainda não favoritou nenhum carro.</p></div>`;
    $('#count').textContent = `${list.length} favorito${list.length===1?'':'s'}`;
    bindCards($('#grid'));
    document.querySelector('#estoque')?.scrollIntoView({behavior:'smooth'});
  });
}

function bindForms(){
  $('#form-usado')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const interesse = fd.get('interesse');
    const c = interesse && byId(interesse);
    const extra = `Meu usado: ${fd.get('marca')} ${fd.get('modelo')}, ano ${fd.get('ano')}, ${fd.get('km')} km${fd.get('placa')?`, placa ${fd.get('placa')}`:''}. Nome: ${fd.get('nome')}. Telefone: ${fd.get('tel')}. Posso enviar as fotos neste WhatsApp.`;
    const msg = c ? waMsg(c,'usado',extra) : `Olá! Quero avaliar meu usado como entrada na Pátio Oeste, em Alphaville.\n\n${extra}`;
    sendWhatsApp(msg);
  });
  $('#form-td')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const c = byId(fd.get('carro'));
    const extra = `Preferência de data: ${fd.get('data')||'a combinar'}, período: ${fd.get('periodo')}. Nome: ${fd.get('nome')}. Telefone: ${fd.get('tel')}.`;
    const msg = c ? waMsg(c,'testdrive',extra) : `Olá! Quero agendar um test-drive na Pátio Oeste, em Alphaville, e ainda estou escolhendo o carro.\n\n${extra}`;
    sendWhatsApp(msg);
  });
  $('#form-sim')?.addEventListener('input', () => {
    // standalone simulator uses first offer or custom value
  });
}

function bindChrome(){
  $('#nav-toggle')?.addEventListener('click', () => $('#nav-m').classList.toggle('on'));
  $$('#nav-m a').forEach(a=>a.addEventListener('click',()=>$('#nav-m').classList.remove('on')));
  $('#d-back')?.addEventListener('click', closeCar);
  $('#cmp-open')?.addEventListener('click', openCompareModal);
  $('#cmp-clear')?.addEventListener('click', () => { state.compare=[]; renderCompare(); renderGrid(); });
  addEventListener('hashchange', onHash);
  addEventListener('popstate', onHash);
  const waf = $('#waf');
  const upd = () => {
    const blocked = $('#compare-bar')?.classList.contains('on');
    waf?.classList.toggle('on', scrollY > innerHeight*0.7 && !$('#detail')?.classList.contains('on') && !blocked);
  };
  addEventListener('scroll', upd, {passive:true});
  upd();
}

function onHash(){
  const h = location.hash || '';
  const m = h.match(/^#carro\/([\w-]+)/);
  if (m) openCar(m[1]);
  else if ($('#detail')?.classList.contains('on')) closeCar();
}

function bindPageSim(){
  const valor = $('#ps-valor'), entrada=$('#ps-entrada'), n=$('#ps-n'), taxa=$('#ps-taxa'), out=$('#ps-out'), link=$('#ps-wa');
  if (!valor) return;
  const run = () => {
    const v=+valor.value||0, e=Math.min(+entrada.value||0,v), N=+n.value||36, t=(+taxa.value||0)/100;
    const financed=Math.max(0,v-e); const fee=890+financed*0.0038;
    const parcela=pmt(financed,t,N); const total=parcela*N+e+fee;
    const r=irrMonthly(financed,parcela,N,fee); const cet=(Math.pow(1+r,12)-1)*100;
    out.innerHTML = `<small>Parcela estimada em ${N}x</small><b>${brl(Math.round(parcela))}</b>
      <p class="cet">Valor financiado ${brl(Math.round(financed))} · Total aproximado ${brl(Math.round(total))}<br>
      CET estimado: ${cet.toFixed(2).replace('.',',')}% a.a. · Taxa informada ${(t*100).toFixed(2).replace('.',',')}% a.m.</p>`;
    const extra=`Simulação do site: valor ${brl(v)}, entrada ${brl(e)}, ${N}x de ${brl(Math.round(parcela))}, taxa ${(t*100).toFixed(2).replace('.',',')}% a.m., CET estimado ${cet.toFixed(2).replace('.',',')}% a.a.`;
    link.href = wa(`Olá! Fiz uma simulação no site da Pátio Oeste e quero entender a parcela e o CET com o consultor.\n\n${extra}`);
  };
  [valor,entrada,n,taxa].forEach(el=>el.addEventListener('input', run));
  run();
}

export function initLoja(){
  const data = window.ESTOQUE;
  state.cars = (data && data.carros) ? data.carros : [];
  fillFilters();
  bindFilters();
  bindForms();
  bindChrome();
  bindPageSim();
  renderOffers();
  renderGrid();
  renderCompare();
  updateCounts();
  boot();
  onHash();

  const { gsap } = window;
  if (gsap && !reduce) {
    gsap.registerPlugin(window.ScrollTrigger);
    const img = document.querySelector('.hero-media img');
    if (img) gsap.to(img, { yPercent: -10, ease:'none', scrollTrigger:{ trigger:'.hero', start:'top top', end:'bottom top', scrub:true }});
  }
}

