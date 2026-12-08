// Depois do `vite build`, gera uma página pronta por idioma:
//   dist/index.html     → português
//   dist/en/index.html  → inglês
// Cada uma já traz o conteúdo dentro do <div id="root"> e o <head> no idioma certo,
// então aparece antes do JavaScript baixar e os buscadores leem as duas versões.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const { render, head, LANGS } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const template = await readFile(resolve(root, 'dist/index.html'), 'utf8');
const marker = '<div id="root"></div>';
if (!template.includes(marker)) throw new Error(`prerender: não achei ${marker} em dist/index.html`);

/*
 * Política de segurança de conteúdo (CSP), no <head> de cada página:
 * - scripts: só os arquivos do próprio site e os scripts embutidos desta página, cada um pela
 *   assinatura (sha256) do seu texto. Um script injetado de fora não roda.
 * - estilos: arquivos do site e estilos embutidos (o HTML usa style="" para as variáveis das
 *   animações).
 * - fontes, imagens, conexões e o resto: só do próprio site.
 * - a única exceção é o Web Analytics do Cloudflare (contagem de visitas, sem cookie): o próprio
 *   Cloudflare põe o script na página, e ele já é quem entrega o site, então ninguém novo vê o acesso.
 * Precisa ser calculada depois de o HTML ficar pronto, porque as assinaturas dependem dele.
 */
const CF_ANALYTICS = { script: 'https://static.cloudflareinsights.com', connect: 'https://cloudflareinsights.com' };

function csp(html) {
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*ld\+json)[^>]*>([\s\S]*?)<\/script>/g)];
  const hashes = inline.map(m => `'sha256-${createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
  return [
    "default-src 'self'",
    `script-src 'self' ${hashes.join(' ')} ${CF_ANALYTICS.script}`,
    "style-src 'self' 'unsafe-inline'",
    "font-src 'self'",
    "img-src 'self' data:",
    `connect-src 'self' ${CF_ANALYTICS.connect}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    'upgrade-insecure-requests',
  ].join('; ');
}

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const swap = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`prerender: não achei ${pattern} no index.html`);
  return html.replace(pattern, value);
};

// a fonte do texto (Reddit Sans, alfabeto latino) começa a baixar junto com o CSS, e não só
// depois dele: assim o título do topo já aparece na fonte certa, sem trocar de fonte na frente do visitante
const fontFile = (await readdir(resolve(root, 'dist/static'))).find(f => /^reddit-sans-latin-wght-normal-.*\.woff2$/.test(f));
if (!fontFile) throw new Error('prerender: não achei a fonte reddit-sans-latin em dist/static');
const fontPreload = `<link rel="preload" as="font" type="font/woff2" href="/static/${fontFile}" crossorigin>\n`;

for (const lang of LANGS) {
  const h = head(lang);
  let html = template;
  html = swap(html, /<html lang="[^"]*">/, `<html lang="${h.htmlLang}">`);
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${esc(h.title)}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(h.description)}">`);
  html = swap(html, /<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(h.title)}">`);
  html = swap(html, /<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(h.ogDescription)}">`);
  html = swap(html, /<meta property="og:locale" content="[^"]*">/, `<meta property="og:locale" content="${h.ogLocale}">`);
  // endereços completos: LinkedIn e WhatsApp não aceitam imagem de prévia com endereço relativo
  html = swap(html, /<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${h.url}">`);
  html = swap(html, /<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${h.image}">`);
  html = swap(html, /<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${h.image}">`);
  html = swap(html, /<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${h.url}">`);
  html = swap(html, /<link rel="alternate" hreflang="pt-BR" href="[^"]*">/, `<link rel="alternate" hreflang="pt-BR" href="${h.alternates.pt}">`);
  html = swap(html, /<link rel="alternate" hreflang="en" href="[^"]*">/, `<link rel="alternate" hreflang="en" href="${h.alternates.en}">`);
  html = swap(html, /<link rel="alternate" hreflang="x-default" href="[^"]*">/, `<link rel="alternate" hreflang="x-default" href="${h.alternates.pt}">`);
  html = swap(html, /<link rel="preload" as="image"/, `${fontPreload}<link rel="preload" as="image"`);
  html = html.replace('</head>', `<script type="application/ld+json">${h.jsonLd}</script>\n</head>`);
  html = html.replace(marker, `<div id="root">${render(lang)}</div>`);

  html = html.replace('<meta charset="utf-8">', `<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="${csp(html)}">\n<meta name="referrer" content="strict-origin-when-cross-origin">`);

  const out = resolve(root, 'dist', lang === 'pt' ? '' : lang, 'index.html');
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log(`prerender: ${lang} → ${out.slice(root.length + 1)}`);
}

// robots.txt e sitemap.xml com as duas versões (o Google liga a PT à EN pelos hreflang)
const { alternates } = head('pt');
const site = alternates.pt.replace(/\/$/, '');
await writeFile(resolve(root, 'dist/robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
const links = `    <xhtml:link rel="alternate" hreflang="pt-BR" href="${alternates.pt}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${alternates.en}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alternates.pt}"/>`;
await writeFile(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
  <url>
    <loc>${alternates.pt}</loc>
${links}
  </url>
  <url>
    <loc>${alternates.en}</loc>
${links}
  </url>
</urlset>
`);
console.log('prerender: robots.txt e sitemap.xml');

await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
