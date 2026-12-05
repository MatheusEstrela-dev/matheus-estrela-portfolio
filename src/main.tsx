import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
// estilos globais primeiro: os de cada componente vêm depois e podem sobrescrever
import './styles/tokens.css';
import './styles/base.css';
import './styles/motion.css';
import { App } from './App';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// no site publicado o HTML já vem pronto (pré-renderizado no build): o React só "acorda" ele.
// No `npm run dev` a página vem vazia e o React desenha tudo.
if (container.hasChildNodes()) hydrateRoot(container, app);
else createRoot(container).render(app);
