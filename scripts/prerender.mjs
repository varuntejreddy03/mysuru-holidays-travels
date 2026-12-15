import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(join(root, 'dist/index.html'), 'utf8');
const { render, routePaths, siteUrl } = await import(join(root, 'dist-server/entry-server.js'));

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

function writePage(path, outFile) {
  const { html, title, description, canonical, jsonLd } = render(path);
  const page = template
    .replaceAll('<!--TITLE-->', esc(title))
    .replaceAll('<!--DESCRIPTION-->', esc(description))
    .replaceAll('<!--CANONICAL-->', canonical)
    .replace('<!--JSONLD-->', `<script type="application/ld+json">${jsonLd}</script>`)
    .replace('<!--APP-->', html);
  const stripped =
    path === '/' ? page : page.replace(/<link rel="preload" href="\/images\/airport\.webp"[^>]*>\n?/, '');
  const finalPage =
    path === '/404'
      ? stripped.replace('</head>', '<meta name="robots" content="noindex" /></head>')
      : stripped;
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, finalPage);
  console.log('prerendered', path);
}

for (const path of routePaths) {
  const out =
    path === '/' ? join(root, 'dist/index.html') : join(root, 'dist', path.slice(1), 'index.html');
  writePage(path, out);
}
writePage('/404', join(root, 'dist/404.html'));
// /payment now lives on the unified contact page.
mkdirSync(join(root, 'dist/payment'), { recursive: true });
writeFileSync(
  join(root, 'dist/payment/index.html'),
  `<!doctype html><html lang="en"><head><meta charset="utf-8" /><title>Payment | Mysuru Holidays Travels</title><link rel="canonical" href="${siteUrl}/contact" /><meta http-equiv="refresh" content="0; url=/contact#payment" /></head><body><p>Payment has moved. <a href="/contact#payment">Go to Pay by UPI</a></p><script>location.replace('/contact#payment')</script></body></html>`,
);

const urls = routePaths
  .map((p) => `  <url><loc>${p === '/' ? siteUrl + '/' : siteUrl + p}</loc></url>`)
  .join('\n');
writeFileSync(
  join(root, 'dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log('sitemap.xml written with', routePaths.length, 'urls');
