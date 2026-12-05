import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// O build sai em dist/: é isso que o nginx serve no container.
// Os arquivos de public/ (fotos, certificados, ícones, favicon) vão como estão.
export default defineConfig({
  plugins: [react()],
  build: { assetsDir: 'static', outDir: 'dist', emptyOutDir: true },
  server: { port: 5180, strictPort: true, host: '127.0.0.1' },
  preview: { port: 4173, strictPort: true, host: '127.0.0.1' },
});
