import { useEffect, useRef } from 'react';

/*
 * Um único listener de scroll/resize para a página inteira, limitado a um quadro (rAF).
 * Cada componente que acompanha a rolagem (barra de progresso, frase, linha da experiência)
 * se inscreve aqui e recebe a altura da janela a cada quadro.
 */
type Frame = (vh: number) => void;
const subscribers = new Set<Frame>();
let ticking = false;

const run = () => {
  ticking = false;
  const vh = window.innerHeight;
  subscribers.forEach(fn => fn(vh));
};
const schedule = () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(run);
};

/** Pede um quadro extra sem precisar de rolagem (ex.: depois de trocar o idioma, a frase muda). */
export const requestScrollFrame = schedule;

export function useScrollFrame(onFrame: Frame) {
  const latest = useRef(onFrame);
  useEffect(() => { latest.current = onFrame; });

  useEffect(() => {
    const fn: Frame = vh => latest.current(vh);
    subscribers.add(fn);
    if (subscribers.size === 1) {
      window.addEventListener('scroll', schedule, { passive: true });
      window.addEventListener('resize', schedule);
    }
    fn(window.innerHeight);
    return () => {
      subscribers.delete(fn);
      if (subscribers.size === 0) {
        window.removeEventListener('scroll', schedule);
        window.removeEventListener('resize', schedule);
      }
    };
  }, []);
}
