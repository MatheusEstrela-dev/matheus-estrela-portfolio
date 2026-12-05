// Depois do `vite build`, coloca o HTML da página dentro do <div id="root"> do dist/index.html.
// Assim o conteúdo aparece antes do JavaScript baixar, como no site estático original.
import { readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const { render } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);

const file = resolve(root, 'dist/index.html');
const html = await readFile(file, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: não achei ${marker} em dist/index.html`);

await writeFile(file, html.replace(marker, `<div id="root">${render()}</div>`));
await rm(resolve(root, 'dist-ssr'), { recursive: true, force: true });
console.log('prerender: dist/index.html com o conteúdo da página');
