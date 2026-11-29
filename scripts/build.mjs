import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { homepage } from './home.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = async file => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const projects = await read('content/projects.json');
const cialo = await read('content/cialo-assets.json');
const retreat = await read('content/retreat-2027.json');
const cleanWordmark = await read('content/cialo-wordmark.json');
const asset = slug => cialo.find(item => item.slug === slug);
const esc = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const origin = 'https://ianmilkowski.netlify.app/';
const arrow = '<span aria-hidden="true">↗</span>';
const image = (item, prefix = '', options = {}) => {
  const variants = item.variants || [];
  const src = variants.at(-1)?.src || item.src;
  return `<img src="${prefix}${esc(src)}"${variants.length ? ` srcset="${variants.map(v => `${prefix}${esc(v.src)} ${v.width}w`).join(', ')}" sizes="${options.sizes || '(max-width: 680px) 92vw, (max-width: 1100px) 46vw, 31vw'}"` : ''} width="${item.width}" height="${item.height}" alt="${esc(options.alt ?? item.alt)}" loading="${options.eager ? 'eager' : 'lazy'}" decoding="async"${options.eager ? ` fetchpriority="${options.priority || 'high'}"` : ''}${options.extra || ''}>`;
};
const art = (item, prefix, caption, classes = '', eager = false) => `<figure class="art ${classes}"><a class="art-link" href="${prefix}${item.src}" data-lightbox data-caption="${esc(caption)}" aria-label="Enlarge: ${esc(item.alt)}">${image(item, prefix, {eager, sizes:'(max-width: 680px) 92vw, 80vw'})}<span class="enlarge" aria-hidden="true">Expand ${arrow}</span></a><figcaption>${esc(caption)}</figcaption></figure>`;

function shell({title, description, route = '', body, theme = '', socialImage = 'assets/cialo/wordmark.png', socialAlt = 'Ciało brand identity by Ian Milkowski'}) {
  const prefix = route ? '../../' : '';
  const og = socialImage;
  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="dark"><meta name="theme-color" content="#0a0a0a">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self'; style-src 'self' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' data:; media-src 'self'; frame-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none'">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}">
<link rel="canonical" href="${origin}${route}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin}${route}"><meta property="og:image" content="${origin}${og}"><meta property="og:image:alt" content="${esc(socialAlt)}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Inter:wght@400;500;600&family=Playfair+Display:wght@700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${prefix}assets/site.css"><link rel="stylesheet" href="${prefix}assets/editorial.css"><script src="${prefix}assets/site.js" defer></script><script src="${prefix}assets/motion.js" defer></script>
</head><body class="${theme}">
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-nav wrap"><a class="signature" href="${prefix || './'}" aria-label="Ian Milkowski, home">Ian Milkowski<span aria-hidden="true">.</span></a><nav aria-label="Main navigation"><a href="${prefix}#work">Work</a><a href="${prefix}#craft">Craft</a><a href="${prefix}#contact">Contact ${arrow}</a></nav></header>
<main id="main">${body}</main>
<footer class="site-footer wrap"><a class="signature" href="${prefix || './'}">Ian Milkowski<span aria-hidden="true">.</span></a><p>© 2026 Ian Milkowski</p><a href="https://linkedin.com/in/ian-milkowski" rel="noopener noreferrer" target="_blank">LinkedIn ${arrow}<span class="sr-only"> (opens a new tab)</span></a><a href="#main">Back to top ↑</a></footer>
<dialog id="image-viewer" aria-labelledby="viewer-title"><div class="viewer-toolbar"><p id="viewer-title">Artwork</p><button type="button" data-viewer-close autofocus>Close <span aria-hidden="true">×</span></button></div><img data-viewer-image alt=""><p data-viewer-caption></p><div class="viewer-nav"><button type="button" data-viewer-prev>Previous image</button><span data-viewer-count></span><button type="button" data-viewer-next>Next image</button></div></dialog>
</body></html>\n`;
}

function contact(prefix = '') {
  return `<section class="contact-block wrap" id="contact"><div><p class="eyebrow">Projects & partnerships</p><h2>Have a project<br><em>or partnership in mind?</em></h2><p>Tell me what you’re building. Open to creative collaborations, brand identity work, and licensing inquiries.</p></div><div class="contact-links"><a class="text-link" href="mailto:consulting@ianmilkowski.com">consulting@ianmilkowski.com ${arrow}</a><a href="https://github.com/ianmilkowski-eng" target="_blank" rel="noopener noreferrer">GitHub ${arrow}<span class="sr-only"> (opens a new tab)</span></a><a href="https://linkedin.com/in/ian-milkowski" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ${arrow}<span class="sr-only"> (opens a new tab)</span></a></div></section>`;
}

function cialoPage() {
  const prefix = '../../';
  const colors = ['amber','gold','pink','green','violet'];
  const mainColor = asset('color-amber');
  return shell({title:'Ciało · Identity & Software Concept | Ian Milkowski',description:'Ciało by Ian Milkowski (U.S. Patent Pending): sculptural lettering, luminous color studies, and an interactive animated wordmark.',route:'projects/cialo/',theme:'cialo',body:`
<header class="project-header wrap"><a class="back-link" href="../../#work">← All work</a><div class="project-heading"><div><p class="eyebrow">Identity & software concept · U.S. Patent Pending</p><h1>Ciało<span>.</span></h1></div><p class="project-deck">A symbol with strength.<br>An identity with energy.</p></div><nav class="chapter-nav" aria-label="Project chapters"><a href="#identity">Identity</a><a href="#symbol">The symbol</a><a href="#motion">In motion</a><a href="#color">Color studies</a></nav></header>
<div class="wrap hero-art" id="identity">${art(cleanWordmark,prefix,'The Ciało wordmark. Pearlescent lettering meets a glowing amber symbol.','wordmark-art',true)}</div>
<section class="project-story wrap" data-reveal><p class="eyebrow">01 / The identity</p><div><h2>Built around<br><em>a distinctive character.</em></h2><p>Identity for Ciało (U.S. Provisional Patent Appl. No. 64/204,846), expressed through a wordmark, an app icon, and a family of color and motion studies. The sculptural ł gives Ciało its signature: a strong silhouette with light, depth, and detail.</p></div></section>
<section class="wrap project-section" data-reveal id="symbol"><div class="section-heading"><div><p class="eyebrow">02 / The symbol</p><h2>One form. Three expressions.</h2></div><p>Silhouette, sculptural detail,<br>and a network of light.</p></div><div class="symbol-grid">${art(asset('symbol-flat'),prefix,'01 · Flat silhouette')}${art(asset('symbol-faceted'),prefix,'02 · Faceted form')}${art(asset('symbol-wireframe'),prefix,'03 · Illuminated wireframe')}</div></section>
<section class="wrap project-section" data-reveal id="motion"><div class="section-heading"><div><p class="eyebrow">03 / In motion</p><h2>An identity that moves.</h2></div><p>Play the original animation<br>and explore its movement.</p></div><div class="motion-stage"><iframe src="../../assets/cialo/interactive/index.html" title="Ciało interactive logo animation with playback controls" loading="lazy" referrerpolicy="no-referrer"></iframe></div><details class="motion-fallback"><summary>Video version & original files</summary><video controls playsinline preload="none" poster="../../assets/cialo/wordmark-clean-960.webp" aria-label="Ciało logo animation"><source src="../../assets/cialo/motion.mp4" type="video/mp4"><a href="../../assets/cialo/motion.mp4">Watch the Ciało animation</a></video><div class="download-links"><a href="../../assets/cialo/motion.mp4" download>Download video ↓</a><a href="../../assets/cialo/motion.gif" download>Download original GIF ↓</a></div></details></section>
<section class="wrap project-section" data-reveal id="color"><div class="section-heading"><div><p class="eyebrow">04 / Color studies</p><h2>Same character.<br>Different energy.</h2></div><p>Explore five expressions<br>of the Ciało identity.</p></div><div class="color-explorer"><a href="${prefix}${mainColor.src}" class="color-stage" data-lightbox data-color-link data-caption="Ciało · Amber"><img src="${prefix}${mainColor.variants.at(-1).src}" width="1254" height="1254" loading="lazy" decoding="async" alt="${mainColor.alt}" data-color-image><span class="enlarge" aria-hidden="true">Expand ${arrow}</span></a><div class="color-panel"><p class="eyebrow">Choose an expression</p><h3 data-color-label role="status" aria-live="polite">Amber</h3><div class="color-controls" data-color-controls hidden role="group" aria-label="Choose the Ciało color">${colors.map((name,i)=>`<button type="button" class="color-option color-${name}" data-color="${name}" data-image="${prefix}${asset('color-'+name).variants.at(-1).src}" data-original="${prefix}${asset('color-'+name).src}" data-alt="${asset('color-'+name).alt}" data-label="${name[0].toUpperCase()+name.slice(1)}" aria-pressed="${i===0}"><span class="swatch" aria-hidden="true"></span>${name[0].toUpperCase()+name.slice(1)}</button>`).join('')}</div><p>The same pearlescent wordmark and wireframe symbol, from warm amber to electric violet.</p></div></div><details class="color-studies"><summary>View every color study</summary><div class="study-grid">${colors.map(name=>art(asset('color-'+name),prefix,`${name[0].toUpperCase()+name.slice(1)} color study`)).join('')}</div></details></section>
<section class="wrap project-section" data-reveal><div class="section-heading"><div><p class="eyebrow">05 / Across formats</p><h2>From icon to signature.</h2></div></div><div class="application-grid">${art(asset('app-icon'),prefix,'The standalone app icon.','icon-art')}${art(asset('wordmark'),prefix,'The standalone transparent wordmark export.','wordmark-art')}</div></section>
<section class="next-project wrap"><p class="eyebrow">Next project</p><a href="../training-room-fitness-retreat/"><h2>The Training Room</h2>${arrow}</a><p>A Costa Rica fitness retreat, and a family connection.</p></section>${contact()}`});
}

function projectPage(p,index) {
  const prefix = '../../';
  const isRetreat = p.slug === 'training-room-fitness-retreat';
  const next = projects[(index + 1) % projects.length];
  const body = `<header class="project-header wrap"><a class="back-link" href="../../#work">← All work</a><div class="project-heading"><div><p class="eyebrow">${esc(p.category.label)} · ${isRetreat ? '2027 edition' : p.yearOld ? `${esc(p.yearOld)} artwork · Event postponed to ${esc(p.year)}` : esc(p.year)}</p><h1 class="standard-title">${esc(p.title)}</h1></div></div><div class="project-facts"><div><span>Discipline</span><p>${esc(p.category.label)}</p></div><div><span>Tools & process${isRetreat ? ' · earlier work' : ''}</span><p>${esc(p.toolsLabel)}</p></div></div></header>
<div class="wrap hero-art">${art(isRetreat?retreat:p.image,prefix,isRetreat?'2027 retreat identity · Nosara, Costa Rica.':p.title,'project-main-art',true)}</div>
<section class="project-story wrap" data-reveal><p class="eyebrow">The project</p><div><h2>${isRetreat?'A family connection.<br><em>A coastal identity.</em>':'Behind the artwork.'}</h2><p>${isRetreat?'The Training Room is my dad’s fitness retreat in Nosara, Costa Rica. This 2027 edition pairs turquoise lettering with layered sunset colors and hibiscus flowers.':esc(p.description)}</p></div></section>
${p.gallery?.length ? `<section class="wrap project-section" data-reveal><div class="section-heading"><h2>Project gallery</h2></div><div class="additional-gallery">${p.gallery.map(item=>art(item,prefix,item.caption || item.alt)).join('')}</div></section>` : ''}
${isRetreat?`<section class="wrap project-section" data-reveal><div class="section-heading"><div><p class="eyebrow">Earlier work · ${esc(p.year)}</p><h2>The previous edition.</h2></div></div><div class="previous-edition">${art(p.image,prefix,'Earlier Training Room promotional artwork, preserved in full.')}<div><p>${esc(p.description)}</p><p class="tools-note">${esc(p.toolsLabel)}</p></div></div></section>`:''}
<section class="next-project wrap"><p class="eyebrow">Next project</p><a href="../${next.slug}/"><h2>${esc(next.title)}</h2>${arrow}</a></section>${contact()}`;
  return shell({title:`${p.title} | Ian Milkowski`,description:isRetreat?'Brand identity for The Training Room, my dad’s fitness retreat in Nosara, Costa Rica. Explore the 2027 artwork and earlier edition.':p.description,route:`projects/${p.slug}/`,socialImage:(isRetreat?retreat:p.image).src,socialAlt:(isRetreat?retreat:p.image).alt,body});
}

const pages = [{file:'index.html',html:await homepage({root,projects,retreat,cialo,cleanWordmark,image,esc,origin})},{file:'projects/cialo/index.html',html:cialoPage()},...projects.map((p,i)=>({file:`projects/${p.slug}/index.html`,html:projectPage(p,i)}))];
for (const {file,html} of pages) { await mkdir(path.dirname(path.join(root,file)),{recursive:true}); await writeFile(path.join(root,file),html); }
const routes = ['', 'projects/cialo/', ...projects.map(p=>`projects/${p.slug}/`)];
await writeFile(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(route=>`<url><loc>${origin}${route}</loc></url>`).join('')}</urlset>\n`);
await writeFile(path.join(root,'.nojekyll'),'');
console.log(`Built ${pages.length} static pages. No runtime dependencies.`);
