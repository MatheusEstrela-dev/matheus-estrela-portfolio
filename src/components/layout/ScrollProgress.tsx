import { useRef } from 'react';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import './ScrollProgress.css';

/** A linha dourada no topo que enche conforme a página rola. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useScrollFrame(vh => {
    const max = document.documentElement.scrollHeight - vh;
    if (ref.current) ref.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
  });
  return <div className="progress" aria-hidden="true" ref={ref} />;
}
