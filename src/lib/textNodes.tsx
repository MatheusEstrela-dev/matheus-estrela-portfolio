import { cloneElement, Fragment, isValidElement, type ReactElement, type ReactNode } from 'react';

/*
 * Ferramentas para "digitar" um trecho de JSX com formatação (spans coloridos, negrito...):
 * contar quantos caracteres de texto ele tem e cortar só um intervalo deles, mantendo as tags.
 */

type WithChildren = ReactElement<{ children?: ReactNode }>;

/** Quantos caracteres de texto existem dentro do nó. */
export function textLength(node: ReactNode): number {
  if (node == null || typeof node === 'boolean') return 0;
  if (typeof node === 'string' || typeof node === 'number') return String(node).length;
  if (Array.isArray(node)) return node.reduce((n, child) => n + textLength(child), 0);
  if (isValidElement(node)) return textLength((node as WithChildren).props.children);
  return 0;
}

/** O mesmo nó, só com os caracteres de texto do intervalo [from, to), nas mesmas tags. */
export function sliceText(node: ReactNode, from: number, to = Infinity): ReactNode {
  let pos = 0;
  const walk = (n: ReactNode): ReactNode => {
    if (n == null || typeof n === 'boolean') return null;
    if (typeof n === 'string' || typeof n === 'number') {
      const s = String(n);
      const start = pos;
      pos += s.length;
      const lo = Math.max(from, start), hi = Math.min(to, pos);
      return hi > lo ? s.slice(lo - start, hi - start) : null;
    }
    if (Array.isArray(n)) return n.map((child, i) => <Fragment key={i}>{walk(child)}</Fragment>);
    if (isValidElement(n)) return cloneElement(n as WithChildren, undefined, walk((n as WithChildren).props.children));
    return null;
  };
  return walk(node);
}
