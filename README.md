# Portfólio · Matheus Estrela

Site pessoal de Matheus Estrela, dev full stack e arquiteto de software.

**No ar:** https://matheusestrela.z47.web.core.windows.net/

## Stack

- **React 19 + TypeScript**, empacotado com **Vite**
- **HTML pré-renderizado no build** (`src/entry-server.tsx` + `scripts/prerender.mjs`): o conteúdo aparece antes do JavaScript baixar, e o React só "hidrata" a página
- **CSS puro por componente**, sem framework (tokens em `src/styles/tokens.css`)
- Animações com `IntersectionObserver`, um único loop de scroll com `requestAnimationFrame` (`src/hooks/useScrollFrame.ts`) e View Transitions nos filtros
- Hospedado como **site estático no Azure Storage** (Chile Central), com os arquivos de texto já enviados em gzip

## Estrutura

```
src/
  components/   uma pasta por seção (hero, projetos, experiência, certificados, galeria...) com seu CSS
  data/         o conteúdo: projetos, experiências, certificados, fotos, depoimentos
  hooks/        useInView, useScrollFrame
  styles/       tokens, base e animações globais
public/         fotos, ícones, certificados (PDF) e favicon, servidos como estão
scripts/        pré-renderização e deploy no Azure
legacy/         a versão original em HTML/CSS puro, antes do React
```

Para editar o conteúdo, mexa só em `src/data/`.

## Comandos

```bash
npm install
npm run dev       # http://127.0.0.1:5180
npm run build     # gera dist/ com o HTML pré-renderizado
npm run preview   # serve o dist/ em http://127.0.0.1:4173
npm run deploy    # build + envio para o Azure Storage (precisa de `az login`)
```

Também há um `Dockerfile` (build com Node + nginx) para rodar em container, por exemplo no Azure Container Apps.
