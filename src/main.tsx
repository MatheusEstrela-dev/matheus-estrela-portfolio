import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// fontes servidas pelo próprio site (sem Google Fonts: nenhum dado do visitante vai para terceiros)
import '@fontsource-variable/reddit-sans';
import '@fontsource-variable/jetbrains-mono';
// estilos globais primeiro: os de cada componente vêm depois e podem sobrescrever
import './styles/tokens.css';
import './styles/base.css';
import './styles/motion.css';
import { App } from './App';
import { langFromPath } from './i18n/lang';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App lang={langFromPath(location.pathname)} />
  </StrictMode>
);

// no site publicado o HTML já vem pronto (pré-renderizado no build, em / e /en/): o React só "acorda" ele.
// No `npm run dev` a página vem vazia e o React desenha tudo.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
