// Builds the static site: node tools/build.mjs  (outputs HTML at the project root, CSS/JS into assets/)
import { writeFileSync, readFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';
import { SITE } from './src/data/site.js';
import { pages, layout } from './src/templates/html.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const src = (p) => join(root, 'tools/src', p);
const out = (p) => join(root, p);
mkdirSync(out('assets/css'), { recursive: true }); mkdirSync(out('assets/js'), { recursive: true });

// HTML
const files = Object.keys(pages);
for (const file of files) {
  const p = pages[file];
  writeFileSync(out(file), layout({ file, ...p }));
}

// CSS (concatenated, readable)
const css = ['fonts', 'base', 'sections', 'visuals', 'motion', 'pages'].map((n) => readFileSync(src(`styles/${n}.css`), 'utf8')).join('\n');
writeFileSync(out('assets/css/style.css'), css);

// JS
await build({ entryPoints: [src('scripts/main.js')], outfile: out('assets/js/script.js'), bundle: true, minify: true, format: 'esm', target: 'es2020', external: ['./hero3d.js'], legalComments: 'none' });
await build({ entryPoints: [src('scripts/hero3d.js')], outfile: out('assets/js/hero3d.js'), bundle: true, minify: true, format: 'esm', target: 'es2020', legalComments: 'none' });

// Sitemap, robots, manifest
import * as data from './src/data/site.js';
const teamImgs = data.team.map((m) => ({ f: m.photo, title: `${m.name}, ${m.role} at Nublix Tech` }));
const projImgs = data.projects.map((p) => ({ f: p.image, title: `${p.name}, ${p.category} by Nublix Tech` }));
const pageImages = { 'index.html': [...teamImgs, ...projImgs], 'about.html': teamImgs, 'developers.html': teamImgs, 'projects.html': projImgs };
const imgTags = (file) => (pageImages[file] || []).map((i) => `\n    <image:image><image:loc>${SITE}/${i.f}</image:loc><image:title>${i.title.replace(/&/g, '&amp;')}</image:title></image:image>`).join('');
const urls = files.filter((f) => f !== '404.html').map((f) => `  <url><loc>${SITE}/${f === 'index.html' ? '' : f}</loc>${imgTags(f)}\n  </url>`).join('\n');
writeFileSync(out('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urls}\n</urlset>\n`);
writeFileSync(out('robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
writeFileSync(out('site.webmanifest'), JSON.stringify({ name: 'Nublix Tech', short_name: 'Nublix', start_url: '/', display: 'standalone', background_color: '#050507', theme_color: '#050507', icons: [{ src: 'icon.png', sizes: '192x192', type: 'image/png' }] }, null, 2));
console.log(`Built ${files.length} pages.`);
