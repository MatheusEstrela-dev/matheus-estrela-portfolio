import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O build sai em dist/: é isso que o nginx serve no container.
// Os arquivos de public/ (fotos, certificados, ícones, favicon) vão como estão.
export default defineConfig({
  plugins: [react()],
  // o ano do build vai igual no HTML pré-renderizado e no JavaScript, para o React não estranhar;
  // no navegador o rodapé troca pelo ano do relógio do visitante (ver Contact.tsx)
  define: { __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()) },
  build: {
    assetsDir: 'static', outDir: 'dist', emptyOutDir: true,
    // fonte sempre como arquivo, nunca embutida no CSS como data: (a CSP só aceita fonte do próprio site)
    assetsInlineLimit: (file: string) => (file.endsWith('.woff2') ? false : undefined),
  },
  server: { port: 5180, strictPort: true, host: '127.0.0.1' },
  preview: { port: 4173, strictPort: true, host: '127.0.0.1' },
});
