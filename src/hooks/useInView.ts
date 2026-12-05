import { useEffect, useRef, useState } from 'react';

type Options = { rootMargin?: string; threshold?: number; once?: boolean };

/**
 * Diz se o elemento está na tela. Com once (padrão), fica true depois da primeira vez:
 * é o que dispara as revelações (.reveal, [data-stagger], .wipe).
 */
export function useInView<T extends Element>({ rootMargin = '0px 0px -12% 0px', threshold = 0.12, once = true }: Options = {}) {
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
