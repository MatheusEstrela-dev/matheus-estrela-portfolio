const mq = (q: string) => typeof window !== 'undefined' && window.matchMedia(q).matches;

/** O visitante pediu menos movimento no sistema. */
export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)');

/** Mouse ou caneta (não toque): só aí os efeitos de hover fazem sentido. */
export const canHover = () => mq('(hover: hover) and (pointer: fine)');
