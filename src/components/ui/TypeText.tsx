import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import { prefersReducedMotion } from '../../lib/media';
import { cancelTyping, enqueueTyping } from '../../lib/typeQueue';
import './TypeText.css';

type Phase = 'full' | 'idle' | 'typing' | 'done';

// tempo para digitar uma linha: proporcional ao tamanho, entre um piso e um teto
const MS_PER_CHAR = 8;
const MIN_MS = 380;
const MAX_MS = 1000;
const FASTEST_MS = 140; // com a fila cheia (rolagem rápida), nunca mais rápido que isso

/**
 * Um texto que se "datilografa" quando entra na tela, com o cursor dourado, e fica escrito.
 * As linhas da página digitam uma de cada vez, na ordem (lib/typeQueue).
 *
 * - O HTML pré-renderizado traz o texto inteiro: o Google lê tudo, e sem JavaScript nada some.
 * - O que ainda não foi digitado já ocupa o lugar, transparente: a linha não muda de tamanho,
 *   e leitores de tela e o Ctrl+F continuam achando o texto inteiro.
 * - Com menos movimento pedido no sistema, o texto aparece inteiro, sem digitar.
 * - Trocar de idioma no meio termina a linha na hora, já no idioma novo.
 */
export function TypeText({ text }: { text: string }) {
  const [ref, inView] = useInView<HTMLSpanElement>();
  const [phase, setPhase] = useState<Phase>('full');
  const [typed, setTyped] = useState(0);
  const textRef = useRef(text);
  textRef.current = text;
  const finish = useRef<(() => void) | null>(null); // encerra a digitação em andamento

  // igual ao servidor na hidratação (texto inteiro); antes de pintar, esconde o que vai ser digitado.
  // Ninguém vê o texto sumir: até entrar na tela, a linha ainda está invisível pela revelação (.reveal).
  useLayoutEffect(() => { if (!prefersReducedMotion()) setPhase('idle'); }, []);

  useEffect(() => {
    const el = ref.current;
    if (!inView || phase !== 'idle' || !el) return;
    enqueueTyping({
      el,
      start: (backlog, done, skip) => {
        if (skip) { setPhase('done'); done(); return; }
        const len = textRef.current.length;
        // até 2 linhas esperando, ritmo normal; com mais, acelera aos poucos
        const rush = 1 + Math.max(0, backlog - 2) * 0.35;
        const total = Math.max(FASTEST_MS, Math.min(MAX_MS, Math.max(MIN_MS, len * MS_PER_CHAR)) / rush);
        let raf = 0;
        const end = () => {
          cancelAnimationFrame(raf);
          finish.current = null;
          setPhase('done');
          done();
        };
        finish.current = end;
        setTyped(0);
        setPhase('typing');
        const t0 = performance.now();
        const tick = (now: number) => {
          const n = Math.min(len, Math.floor(((now - t0) / total) * len) + 1);
          setTyped(n);
          if (n >= len) end();
          else raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
    });
    return () => cancelTyping(el);
  }, [inView, phase, ref]);

  // trocou o idioma digitando: termina já, mostrando o texto novo inteiro
  useEffect(() => { finish.current?.(); }, [text]);
  // saiu da página digitando: libera a fila para a próxima linha
  useEffect(() => () => finish.current?.(), []);

  if (phase === 'full' || phase === 'done') return <span ref={ref}>{text}</span>;
  const shown = phase === 'typing' ? typed : 0;
  return (
    <span ref={ref}>
      {text.slice(0, shown)}
      {phase === 'typing' && <span className="typed__caret" aria-hidden="true" />}
      <span className="typed__rest">{text.slice(shown)}</span>
    </span>
  );
}
