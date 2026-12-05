import type { ComponentPropsWithoutRef, ElementType } from 'react';
import { useInView } from '../../hooks/useInView';
import { cx, vars } from '../../lib/css';

type RevealProps<E extends ElementType> = {
  as?: E;
  /** atraso da entrada em ms (vira a variável --d) */
  delay?: number;
} & ComponentPropsWithoutRef<E>;

/** Qualquer elemento que sobe e aparece uma vez, quando entra na tela (.reveal → .is-in). */
export function Reveal<E extends ElementType = 'div'>({ as, delay, className, style, ...rest }: RevealProps<E>) {
  const Tag: ElementType = as ?? 'div';
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={cx('reveal', className, inView && 'is-in')}
      style={delay != null ? vars({ '--d': `${delay}ms` }, style) : style}
      {...rest}
    />
  );
}
