import type { CSSProperties } from 'react';

/** Junta classes, ignorando as falsas: cx('a', ok && 'b') */
export const cx = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

/** Variáveis CSS (--d, --pos...) num style tipado. */
export const vars = (v: Record<`--${string}`, string | number>, rest?: CSSProperties) =>
  ({ ...rest, ...v }) as CSSProperties;

/** Atraso de cada filho num grupo [data-stagger]: rápido no começo, depois desacelera, com teto. */
export const staggerDelay = (i: number) => Math.round(Math.min(i, 7) * 55 + Math.sqrt(i) * 20);
export const stagger = (i: number) => vars({ '--d': `${staggerDelay(i)}ms` });
