import { useRef } from 'react';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { prefersReducedMotion } from '../../lib/media';
import './Statement.css';

const TEXT = 'O banco decide, o modelo redige. Cada alerta aponta o laudo, a página e quem revisou.';
const PARTS = TEXT.split(/(\s+)/);

/** A frase fica presa na tela e as palavras acendem uma a uma conforme a rolagem. */
export function Statement() {
  const section = useRef<HTMLElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);

  useScrollFrame(vh => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    // 0 quando o topo da seção encosta no topo da tela, 1 quando o trecho preso termina
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (-r.top / (r.height - vh)) * 1.15));
    const lit = p * words.current.length;
    words.current.forEach((w, i) => {
      w.style.opacity = (0.16 + 0.84 * Math.min(1, Math.max(0, lit - i))).toFixed(3);
    });
  });

  let w = 0;
  return (
    <section className="statement" aria-label="Princípio da Hardness IA" ref={section}>
      <div className="statement__pin">
        <div className="wrap">
          <p className="statement__text">
            {PARTS.map((part, i) => {
              if (/^\s+$/.test(part)) return part;
              const index = w++;
              return <span className="w" key={i} ref={el => { if (el) words.current[index] = el; }}>{part}</span>;
            })}
          </p>
          <p className="statement__src">O princípio por trás da <b>Hardness IA</b></p>
        </div>
      </div>
    </section>
  );
}
