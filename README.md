# Portfólio · Matheus Estrela

Site pessoal de Matheus Estrela, dev full stack e arquiteto de software.

**No ar:** https://matheusestrela.dev/ (português) e https://matheusestrela.dev/en/ (English)

## Stack

- **React 19 + TypeScript**, empacotado com **Vite**
- **Bilíngue (PT/EN)**: cada idioma tem o próprio endereço (`/` e `/en/`) e a própria página pré-renderizada; o switch no menu troca na hora, sem recarregar
- **HTML pré-renderizado no build** (`src/entry-server.tsx` + `scripts/prerender.mjs`): o conteúdo aparece antes do JavaScript baixar, e o React só "hidrata" a página
- **CSS puro por componente**, sem framework (tokens em `src/styles/tokens.css`)
- Animações com `IntersectionObserver`, um único loop de scroll com `requestAnimationFrame` (`src/hooks/useScrollFrame.ts`) e View Transitions nos filtros
- Hospedado como **site estático no Azure Storage** (Chile Central), com os arquivos de texto já enviados em gzip, atrás da **Cloudflare** (domínio `matheusestrela.dev`, HTTPS)

## Estrutura

```
src/
  components/   uma pasta por seção (hero, projetos, experiência, certificados, galeria...) com seu CSS
  data/         o conteúdo: projetos, experiências, certificados, fotos, depoimentos
  hooks/        useInView, useScrollFrame
  i18n/         idiomas: textos da interface (ui.ts), título/descrição (meta.ts) e o contexto do idioma
  styles/       tokens, base e animações globais
public/         fotos, ícones, certificados (PDF) e favicon, servidos como estão
scripts/        pré-renderização e deploy no Azure
legacy/         a versão original em HTML/CSS puro, antes do React
```

Para editar o conteúdo, mexa só em `src/data/` (cada texto tem a versão `pt` e `en`) e, para botões e títulos, em `src/i18n/ui.ts`.

## Comandos

```bash
npm install
npm run dev       # http://127.0.0.1:5180
npm run build     # gera dist/ com o HTML pré-renderizado
npm run preview   # serve o dist/ em http://127.0.0.1:4173
npm run deploy    # build + envio para o Azure Storage (precisa de `az login`)
```

O deploy entra com o seu login do Azure (Microsoft Entra), não com a chave da conta: a chave do Storage fica
desligada e a conta tem só a permissão "Storage Blob Data Contributor" nele. No fim, o deploy avisa os buscadores
do IndexNow (Bing, Yandex e quem usa o Bing) que as páginas mudaram.

## Segurança

- **CSP** no `<head>` de cada página, gerada no build (`scripts/prerender.mjs`): só roda script do próprio site
  e os scripts embutidos com hash conhecido. Fontes, imagens e estilos também só do próprio site. A única
  exceção é o Web Analytics do Cloudflare (contagem de visitas, sem cookie), que o próprio Cloudflare insere.
- **Sem terceiros:** as fontes (Reddit Sans e JetBrains Mono) vêm do npm (`@fontsource-variable`) e são
  servidas pelo próprio site. Nenhum dado do visitante vai para o Google ou outro serviço.
- **Dependabot** ligado no GitHub: avisa e abre PR quando uma dependência tem falha conhecida.
- **Cloudflare** na frente: proteção contra DDoS e limite de requisições por IP.

Também há um `Dockerfile` (build com Node + nginx) para rodar em container, por exemplo no Azure Container Apps.
