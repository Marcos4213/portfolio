#!/usr/bin/env node
/* ============================================================
   build.mjs — gera as demos (<nicho>/<n>/index.html) e o hub
   modelos/index.html a partir de nichos/*.js + templates/.

   Uso:  node build.mjs
   ============================================================ */
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fotosDe, fotoUrl } from './templates/fotos.js';
import { specDe } from './templates/pages.mjs';
import { renderSpec } from './templates/render-page.mjs';
import { WHATSAPP } from './templates/contato.mjs';

/* Nichos que aparecem no hub /modelos/ e no QR (os demais continuam no repo, ocultos). */
const VISIVEIS = ['beleza', 'otica', 'concessionaria', 'roupas'];

const ROOT = dirname(fileURLToPath(import.meta.url));
const NICHOS = join(ROOT, 'nichos');
const TEMPLATES = join(ROOT, 'templates');

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const wa = (num, msg) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
const img = (seed, w = 900, h = 700) => `https://picsum.photos/seed/${encodeURIComponent(seed)}/${w}/${h}`;
const pick = (fotos, i, w = 900, h = 700) =>
  fotos?.length ? fotoUrl(fotos[i % fotos.length][0], w, h) : img('store', w, h);
const alt = (fotos, i, fallback = '') =>
  fotos?.length ? fotos[i % fotos.length][1] : fallback;
const fontUrl = (fonte = 'Sora') => {
  const f = fonte.trim().replace(/\s+/g, '+');
  return `https://fonts.googleapis.com/css2?family=${f}:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap`;
};

/* ---------- página ---------- */
function renderDemo(v, nicho) {
  const spec = specDe(nicho.slug, v.slug);
  if (!spec) throw new Error(`Sem página para ${nicho.slug}/${v.slug}`);
  return renderSpec(spec);
}


/* ---------- hub modelos/index.html ---------- */
const ARQ_LABEL = {
  loja: 'Loja virtual',
  agenda: 'Agendamento',
  orcamento: 'Orçamento',
  servicos: 'Preços e serviços',
};

function renderHub(all) {
  const total = all.reduce((n, n2) => n + n2.variants.length, 0);

  const navPills = all.map(n => `<a class="pill" href="#${n.slug}">${n.icone} ${esc(n.label)}</a>`).join('');

  const blocks = all.map(n => {
    const cards = n.variants.map((v, i) => {
      const fotos = fotosDe(n.slug, String(v.slug));
      return `
        <a class="vcard reveal" href="../${n.slug}/${v.slug}/" style="--d:${i * 80}ms">
          <div class="thumb" style="background:linear-gradient(135deg,${v.tema.accent},${v.tema.accentDark})">
            <img src="${v.thumb ? `../${n.slug}/${v.slug}/${v.thumb}` : pick(fotos, 0, 640, 460)}" alt="${esc(v.thumb ? v.nome : alt(fotos, 0, v.nome))}" loading="lazy" decoding="async">
            <span class="pos">${esc(v.posicionamento)}</span>
            <span class="arq">${esc(ARQ_LABEL[v.arquetipo] || 'Página')}</span>
          </div>
          <div class="vbody">
            <h3>${esc(v.nome)}</h3>
            <p>${esc(v.tagline)}</p>
            <span class="open">Abrir demo <span class="arr">↗</span></span>
          </div>
        </a>`;
    }).join('');
    return `
  <section class="nblock" id="${n.slug}">
    <div class="nhead reveal">
      <span class="icone">${n.icone}</span>
      <div>
        <h2>${esc(n.label)}</h2>
        <p>${esc(n.nichoFoco)}</p>
      </div>
      <span class="count">${n.variants.length} modelos</span>
    </div>
    <div class="vgrid">${cards}
    </div>
  </section>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<script>document.documentElement.classList.add('js')</script>
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Modelos de página por nicho — ${total} demos ao vivo</title>
<meta name="description" content="Páginas de vendas reais por nicho: pet shop, ótica, gráfica, móveis, uniformes, salão e estética. Abra no celular e veja como fica o seu.">
<meta name="theme-color" content="#0E9F6E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
:root{--ink:#080C18;--paper:#F7F8FC;--acc:#0E9F6E;--gold:#FFD166;--line:#E6E9F3;--txt:#141B30;--mut:#5C6680;--ease:cubic-bezier(.32,.72,0,1);--ease-out:cubic-bezier(.16,1,.3,1)}
html{scroll-behavior:smooth}
body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:var(--paper);color:var(--txt);line-height:1.6;-webkit-font-smoothing:antialiased}
h1,h2,h3{font-family:'Sora',sans-serif;line-height:1.08;letter-spacing:-.025em;font-weight:800}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
.wrap{max-width:1140px;margin-inline:auto;padding-inline:22px}
.progress{position:fixed;inset:0 0 auto 0;height:3px;z-index:80;background:linear-gradient(90deg,var(--acc),var(--gold));transform:scaleX(0);transform-origin:0 50%}
.hero{background:radial-gradient(900px 520px at 82% -8%,rgba(14,159,110,.28),transparent 62%),radial-gradient(760px 520px at -12% 92%,rgba(64,110,255,.2),transparent 62%),var(--ink);color:#EDF1FA;padding:96px 0 76px;position:relative;overflow:hidden}
.eyebrow{display:inline-flex;align-items:center;gap:9px;font-size:11px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#0A0F1E;background:var(--gold);border-radius:999px;padding:7px 15px}
.hero h1{font-size:clamp(32px,6.4vw,60px);margin:18px 0 16px}
.hero h1 em{font-style:normal;background:linear-gradient(96deg,#12d68a,#7CF5C4 60%,#FFD166);-webkit-background-clip:text;background-clip:text;color:transparent}
.hero p{color:#B7C1DA;max-width:38rem;font-size:17px}
.pills{display:flex;gap:9px;flex-wrap:wrap;margin-top:30px}
.pill{background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.15);border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:600;color:#DCE3F3;transition:transform .35s var(--ease),background .35s}
.pill:hover{transform:translateY(-2px);background:rgba(255,255,255,.14)}
.nblock{padding:64px 0 20px;scroll-margin-top:20px}
.nhead{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:26px}
.nhead .icone{width:54px;height:54px;border-radius:16px;background:#fff;border:1px solid var(--line);display:grid;place-items:center;font-size:24px;box-shadow:0 6px 18px rgba(10,16,40,.06)}
.nhead h2{font-size:clamp(23px,3.6vw,32px);color:#0B1230}
.nhead p{font-size:14px;color:var(--mut)}
.nhead .count{margin-left:auto;font-size:11.5px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--acc);background:#E3F5EC;border-radius:999px;padding:6px 13px}
.vgrid{display:grid;gap:18px}
.vcard{background:#fff;border:1px solid var(--line);border-radius:20px;overflow:hidden;box-shadow:0 8px 24px rgba(10,16,40,.06);transition:transform .55s var(--ease),box-shadow .55s var(--ease)}
.vcard:hover{transform:translateY(-6px);box-shadow:0 26px 56px rgba(10,16,40,.14)}
.thumb{position:relative;aspect-ratio:16/11;overflow:hidden}
.thumb img{width:100%;height:100%;object-fit:cover;transition:transform 1s var(--ease);mix-blend-mode:luminosity;opacity:.92}
.vcard:hover .thumb img{transform:scale(1.06)}
.thumb .pos{position:absolute;top:12px;left:12px;background:rgba(6,10,22,.78);backdrop-filter:blur(8px);color:#fff;font-size:10.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;border-radius:999px;padding:5px 11px}
.thumb .arq{position:absolute;right:12px;bottom:12px;background:#FFD166;color:#0A0F1E;font-size:10px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;border-radius:999px;padding:5px 11px;box-shadow:0 6px 16px rgba(6,10,22,.3)}
.vbody{padding:20px}
.vbody h3{font-size:19px;color:#0B1230;margin-bottom:5px}
.vbody p{font-size:13.5px;color:var(--mut);min-height:2.7em}
.open{display:inline-flex;align-items:center;gap:8px;margin-top:14px;font-weight:800;font-size:13.5px;color:#0B1230}
.open .arr{width:28px;height:28px;border-radius:50%;background:#0B1230;color:#fff;display:grid;place-items:center;font-size:12px;transition:transform .35s var(--ease)}
.vcard:hover .open .arr{transform:translate(3px,-3px)}
footer{padding:70px 0 90px;text-align:center;color:var(--mut);font-size:13px}
footer b{color:#0B1230}
.reveal{opacity:1}
.js .reveal{opacity:0;transform:translateY(26px);filter:blur(5px);transition:opacity .85s var(--ease-out),transform .85s var(--ease-out),filter .85s var(--ease-out);transition-delay:var(--d,0ms)}
.js .reveal.in{opacity:1;transform:none;filter:none}
@media(min-width:700px){.vgrid{grid-template-columns:repeat(3,1fr)}}
@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}.reveal{opacity:1;transform:none;filter:none;transition:none}*{transition-duration:.01ms!important;animation-duration:.01ms!important}}
</style>
</head>
<body>
<div class="progress" aria-hidden="true"></div>

<header class="hero"><div class="wrap">
  <span class="eyebrow">${total} demos ao vivo · ${all.length} nichos</span>
  <h1>Escolha o seu ramo e veja <em>como fica o seu</em>.</h1>
  <p>Não é mockup. É página real, abre no celular, tem WhatsApp no botão e está no ar agora. Cada nicho tem três páginas diferentes: loja com sacola, agendamento com calendário, orçamento com simulador e tabela de preços.</p>
  <div class="pills">${navPills}</div>
</div></header>

<div class="wrap">
${blocks}
</div>

<footer><div class="wrap">
  <b>Marcos · páginas de vendas que vendem</b><br>
  <a href="./qr.html">QR codes das demos</a> · <a href="../">← voltar ao portfólio</a>
</div></footer>

<script>
(()=>{const b=document.querySelector('.progress');const r=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('scroll',()=>{const m=document.documentElement.scrollHeight-innerHeight;b.style.transform='scaleX('+(m>0?Math.min(scrollY/m,1):0)+')'},{passive:true});
const els=[...document.querySelectorAll('.reveal')];
if(r){els.forEach(e=>e.classList.add('in'))}else{const p=new Set(els);const show=e=>{if(p.has(e)){p.delete(e);e.classList.add('in')}};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)show(e.target)}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
els.forEach(e=>io.observe(e));
const sweep=()=>{if(!p.size)return;const l=innerHeight*.94;for(const e of p){if(e.getBoundingClientRect().top<l)show(e)}};
addEventListener('scroll',sweep,{passive:true});sweep();setTimeout(()=>els.forEach(show),4000)}})();
</script>
</body>
</html>`;
}

/* ---------- QR codes para uso presencial ---------- */
const BASE = 'https://marcos4213.github.io/portfolio';

function renderQR(all) {
  const blocks = all.map(n => {
    const cards = n.variants.map(v => {
      const url = `${BASE}/${n.slug}/${v.slug}/`;
      const qr = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&margin=0&data=${encodeURIComponent(url)}`;
      return `
      <article class="qcard">
        <img src="${qr}" alt="QR code da demo ${esc(v.nome)}" width="130" height="130" loading="lazy">
        <div>
          <b>${esc(v.nome)}</b>
          <span>${esc(v.posicionamento)}</span>
          <code>${esc(url.replace(BASE + '/', ''))}</code>
        </div>
      </article>`;
    }).join('');
    return `
    <section class="qblock">
      <h2>${n.icone} ${esc(n.label)}</h2>
      <div class="qgrid">${cards}</div>
    </section>`;
  }).join('');

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>QR codes das demos — para levar na visita</title>
<meta name="robots" content="noindex">
<link href="https://fonts.googleapis.com/css2?family=Sora:wght@600;800&family=Plus+Jakarta+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{font-family:'Plus Jakarta Sans',system-ui,sans-serif;background:#F7F8FC;color:#141B30;line-height:1.5;padding:32px 22px 60px}
h1,h2{font-family:'Sora',sans-serif;letter-spacing:-.02em}
h1{font-size:26px;margin-bottom:6px}
.top{max-width:1100px;margin:0 auto 28px}
.top p{color:#5C6680;font-size:14px;max-width:46rem}
.top a{color:#0E9F6E;font-weight:700;text-decoration:none}
.qblock{max-width:1100px;margin:0 auto 30px}
.qblock h2{font-size:17px;margin-bottom:12px;color:#0B1230}
.qgrid{display:grid;gap:10px}
.qcard{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid #E6E9F3;border-radius:14px;padding:12px 14px}
.qcard img{width:88px;height:88px;flex:0 0 auto;border-radius:8px;background:#fff}
.qcard b{display:block;font-size:14px;color:#0B1230}
.qcard span{display:block;font-size:11.5px;color:#5C6680;text-transform:uppercase;letter-spacing:.08em;font-weight:700;margin:2px 0 4px}
.qcard code{font-size:11px;color:#8A93AA;word-break:break-all}
@media(min-width:640px){.qgrid{grid-template-columns:repeat(2,1fr)}}
@media(min-width:1000px){.qgrid{grid-template-columns:repeat(3,1fr)}}
@media print{
  body{background:#fff;padding:0}
  .no-print{display:none}
  .qblock{page-break-inside:avoid;margin-bottom:14px}
  .qcard{border-color:#ccc}
}
</style>
</head>
<body>
<div class="top">
  <h1>QR codes das demos</h1>
  <p>Cada código abre a página publicada no celular do cliente. Imprima, recorte ou mostre direto na tela durante a visita. <span class="no-print">· <a href="./">voltar aos modelos</a> · <a href="javascript:print()">imprimir</a></span></p>
</div>
${blocks}
</body>
</html>`;
}

/* ---------- main ---------- */
const files = (await readdir(NICHOS)).filter(f => f.endsWith('.js') && !f.startsWith('_'));
const all = [];
for (const f of files.sort()) {
  const mod = await import(pathToFileURL(join(NICHOS, f)).href);
  const nicho = mod.default;
  if (!nicho?.variants?.length) {
    console.warn(`  ! ${f}: sem variants, ignorado`);
    continue;
  }
  all.push(nicho);
}

let pages = 0;
for (const nicho of all) {
  if (!VISIVEIS.includes(nicho.slug)) continue;
  for (const v of nicho.variants) {
    const outDir = join(ROOT, nicho.slug, String(v.slug));
    await mkdir(outDir, { recursive: true });
    const outFile = join(outDir, 'index.html');
    /* Demo feita à mão (arquivo MANUAL na pasta ou data-artesanal no <html>): não regera.
       Só atualiza o número da <meta name="wa">, se houver, a partir de templates/contato.mjs. */
    const atual = await readFile(outFile, 'utf8').catch(() => '');
    if (existsSync(join(outDir, 'MANUAL')) || /<html[^>]*data-artesanal/.test(atual)) {
      await writeFile(outFile, atual.replace(/(<meta name="wa" content=")\d+(")/, `$1${WHATSAPP}$2`), 'utf8');
      console.log(`  = ${nicho.slug}/${v.slug}  ${v.nome} (feita à mão, mantida)`);
      continue;
    }
    await writeFile(outFile, renderDemo(v, nicho), 'utf8');
    pages++;
    console.log(`  ✓ ${nicho.slug}/${v.slug}  ${v.nome}`);
  }
}

await mkdir(join(ROOT, 'modelos'), { recursive: true });
const vis = VISIVEIS.map(s => all.find(n => n.slug === s)).filter(Boolean);
/* A home /modelos/ agora é feita à mão (arquivo modelos/MANUAL): o gerador antigo só roda se ele não existir. */
const hubFile = join(ROOT, 'modelos', 'index.html');
if (!existsSync(join(ROOT, 'modelos', 'MANUAL'))) await writeFile(hubFile, renderHub(vis), 'utf8');
else await writeFile(hubFile, (await readFile(hubFile, 'utf8')).replace(/wa\.me\/\d+/g, `wa.me/${WHATSAPP}`), 'utf8');
await writeFile(join(ROOT, 'modelos', 'qr.html'), renderQR(vis), 'utf8');

console.log(`\n  ${pages} demos geradas · hub em modelos/index.html · QR em modelos/qr.html\n`);
