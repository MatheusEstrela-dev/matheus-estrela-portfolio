import { useState } from 'react';
import { useScrollFrame } from './useScrollFrame';

/**
 * Qual seção está na tela: a última da lista (em ordem na página) cujo topo já passou de 40%
 * da altura da janela. Antes da primeira, nenhuma (null). Usado pelo menu e pelo índice lateral.
 */
export function useActiveSection(hrefs: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useScrollFrame(vh => {
    const line = vh * 0.4;
    let current: string | null = null;
    for (const href of hrefs) {
      const el = document.querySelector(href);
      if (el && el.getBoundingClientRect().top <= line) current = href;
    }
    setActive(current);
  });
  return active;
}
