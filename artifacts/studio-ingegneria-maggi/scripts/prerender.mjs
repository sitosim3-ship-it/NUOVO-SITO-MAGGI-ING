// Prepara l'HTML già pronto di ogni pagina del sito (dopo `vite build`).
// - una cartella per pagina: /servizi/<nome>/index.html, /progetti/<nome>/index.html, ...
// - titolo, descrizione e anteprima social specifici per ogni pagina
// - sitemap.xml per Google
// Così il testo compare subito, anche prima che il JavaScript sia caricato,
// e Google legge ogni servizio e progetto come pagina a sé.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'dist/public');
const serverEntry = path.join(root, 'dist/server/entry-server.js');
const base = process.env.BASE_PATH ?? '/';

const { render, allRoutes, SITE_URL } = await import(pathToFileURL(serverEntry).href);
const template = fs.readFileSync(path.join(outDir, 'index.html'), 'utf8');

const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
// Indirizzo pubblico (sempre sul dominio, anche se in prova il sito vive in una sottocartella)
const publicUrl = (p) => `${SITE_URL}/${p}`;
const absImage = (src) => (src ? `${SITE_URL}/${src.slice(base.length)}` : null);

function setMeta(html, attr, key, value) {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  return re.test(html) ? html.replace(re, `$1${esc(value)}$2`) : html;
}

const today = new Date().toISOString().slice(0, 10);
const urls = [];

for (const route of allRoutes()) {
  const { html: body, meta } = render(`${base}${route}`);
  let page = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  const url = publicUrl(route);

  if (meta.title) {
    page = page.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
    page = setMeta(page, 'name', 'description', meta.description);
    page = setMeta(page, 'property', 'og:title', meta.title);
    page = setMeta(page, 'property', 'og:description', meta.description);
    page = setMeta(page, 'name', 'twitter:title', meta.title);
    page = setMeta(page, 'name', 'twitter:description', meta.description);
    const img = absImage(meta.image);
    if (img) {
      page = setMeta(page, 'property', 'og:image', img);
      page = setMeta(page, 'name', 'twitter:image', img);
      page = page.replace(/\s*<meta property="og:image:(width|height)" content="\d+" \/>/g, '');
    }
  }
  page = setMeta(page, 'property', 'og:url', url);
  page = page.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`);

  const file = path.join(outDir, route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, page);
  urls.push(url);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
fs.writeFileSync(path.join(outDir, 'sitemap.xml'), sitemap);
fs.rmSync(path.join(root, 'dist/server'), { recursive: true, force: true });
console.log(`Pagine preparate: ${urls.length} · sitemap.xml scritta`);
