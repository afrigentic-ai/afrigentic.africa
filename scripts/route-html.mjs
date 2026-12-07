// After `vite build`: write a static HTML file per page (dist/iris.html, ...) carrying that page's
// title, description, canonical and Open Graph tags, so search engines read them without running JS.
// vercel.json `cleanUrls` serves dist/iris.html at /iris. Titles come from src/config/meta.json.
import { readFileSync, writeFileSync } from 'node:fs';

const ORIGIN = 'https://afrigentic.africa';
const META = JSON.parse(readFileSync('src/config/meta.json', 'utf8'));
const base = readFileSync('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function swap(html, re, value) {
  if (!re.test(html)) throw new Error(`route-html: pattern not found ${re}`);
  return html.replace(re, value);
}

for (const [path, m] of Object.entries(META)) {
  if (path === '/' || path === '/404') continue;
  const title = esc(m.full ?? `${m.title} · Afrigentic`);
  const desc = esc(m.description);
  const url = `${ORIGIN}${path}`;
  let html = base;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${desc}" />`);
  html = swap(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = swap(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${title}" />`);
  html = swap(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = swap(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${desc}" />`);
  writeFileSync(`dist${path}.html`, html);
}
console.log('route-html: wrote', Object.keys(META).filter((p) => p !== '/' && p !== '/404').length, 'pages');
