// Depois do `vite build`, gera uma página pronta por idioma:
//   dist/index.html     → português
//   dist/en/index.html  → inglês
// Cada uma já traz o conteúdo dentro do <div id="root"> e o <head> no idioma certo,
// então aparece antes do JavaScript baixar e os buscadores leem as duas versões.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const { render, head, LANGS } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const template = await readFile(resolve(root, 'dist/index.html'), 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: não achei ${marker} em dist/index.html`);

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: não achei ${pattern} no index.html`);
  return html.replace(pattern, value);
};

for (const lang of LANGS) {
  const h = head(lang);
  let html = template;
  html = swap(html, /<html lang="[^"]*">/, `<html lang="${h.htmlLang}">`);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(h.title)}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(h.description)}">`);
  html = swap(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(h.title)}">`);
  html = swap(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(h.ogDescription)}">`);
  html = swap(html, /<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${h.ogLocale}">`);
  html = html.replace(marker, `<div id="root">${render(lang)}</div>`);

  const out = resolve(root, 'dist', lang === 'pt' ? '' : lang, 'index.html');
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`prerender: ${lang} → ${out.slice(root.length + 1)}`);
}

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
