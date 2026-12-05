import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../lib/css';
import { ArrowRight } from './Icons';
import './Button.css';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: 'primary' | 'ghost' | 'whatsapp';
  /** mostra a seta que anda para a direita no hover */
  arrow?: boolean;
  children: ReactNode;
};

/** Link com cara de botão (.btn). O primário é o dourado escovado. */
export function Button({ variant = 'ghost', arrow, className, children, ...rest }: Props) {
  return (
    <a className={cx('btn', variant !== 'ghost' && `btn--${variant}`, className)} {...rest}>
      {children}
      {arrow && <ArrowRight />}
    </a>
  );
}
