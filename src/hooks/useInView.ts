import { useEffect, useRef, useState } from 'react';

type Options = { rootMargin?: string; threshold?: number; once?: boolean };

/**
 * Diz se o elemento está na tela. Com once (padrão), fica true depois da primeira vez:
 * é o que dispara as revelações (.reveal, [data-stagger], .wipe).
 *
 * Padrão: dispara quando o elemento passa da linha de 88% da altura da tela (threshold 0).
 * Não use uma porcentagem do elemento (ex.: 0.12) para blocos que podem ficar altos: no celular
 * a lista de depoimentos passa de 4.700px, 12% dela (570px) não cabe na tela e ela nunca aparecia.
 */
export function useInView<T extends Element>({ rootMargin = '0px 0px -12% 0px', threshold = 0, once = true }: Options = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        if (once) io.disconnect();
      } else if (!once) {
        setInView(false);
      }
    }, { rootMargin, threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, threshold, once]);

  return [ref, inView] as const;
}
