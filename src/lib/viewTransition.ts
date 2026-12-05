import { prefersReducedMotion } from './media';

/**
 * Roda uma atualização da página dentro de uma View Transition (crossfade), quando o navegador tem
 * e o visitante não pediu menos movimento. Se outra transição começar antes desta terminar, o navegador
 * pula a anterior: isso é normal, então os avisos de "transição pulada" são silenciados.
 */
export function withViewTransition(update: () => void) {
  if (!document.startViewTransition || prefersReducedMotion()) {
    update();
    return;
  }
  const vt = document.startViewTransition(update);
  vt.ready.catch(() => {});
  vt.finished.catch(() => {});
  vt.updateCallbackDone.catch(() => {});
}
