import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { prefersReducedMotion } from '../../lib/media';
import { sliceText, textLength } from '../../lib/textNodes';
import './Terminal.css';

const START = 500;       // espera o card começar a aparecer
const CMD_CHAR = 45;     // comando ($ ...): ritmo de quem está digitando
const OUT_CHAR = 18;     // linhas de saída: bem mais rápidas
const AFTER_CMD = 420;   // pausa depois do comando, como se estivesse rodando
const BETWEEN = 220;     // pausa entre as linhas de saída

type State = 'idle' | 'typing' | 'done';

/**
 * Um terminal desenhado que "digita" as linhas quando o card aparece, uma vez.
 * As linhas já ocupam o espaço desde o início (invisíveis), então o card não muda de tamanho.
 * Com menos movimento pedido, o texto aparece inteiro de uma vez.
 */
export function Terminal({ lines, play }: { lines: ReactNode[]; play: boolean }) {
  const lengths = useMemo(() => lines.map(textLength), [lines]);
  const commands = useMemo(() => lines.map(line => textOf(line).startsWith('$')), [lines]);
  const [state, setState] = useState<State>('idle');
  const [typed, setTyped] = useState(0); // caracteres já digitados, somando todas as linhas

  useEffect(() => {
    if (!play || state !== 'idle') return;
    if (prefersReducedMotion()) { setState('done'); return; }

    // a sequência inteira de "teclas": quanto esperar antes de cada caractere aparecer
    const steps: number[] = [];
    lengths.forEach((len, i) => {
      for (let c = 0; c < len; c++) {
        if (c > 0) steps.push(commands[i] ? CMD_CHAR : OUT_CHAR);
        else if (i === 0) steps.push(START);
        else steps.push(commands[i - 1] ? AFTER_CMD : BETWEEN);
      }
    });

    let k = 0;
    let timer = 0;
    setState('typing');
    const next = () => {
      k++;
      setTyped(k);
      if (k >= steps.length) { setState('done'); return; }
      timer = window.setTimeout(next, steps[k]);
    };
    timer = window.setTimeout(next, steps[0]);
    return () => clearTimeout(timer);
  }, [play]); // roda uma vez, quando o card aparece

  // em que linha e em que caractere está o cursor agora
  let cursorLine = lines.length - 1;
  let cursorChar = lengths[cursorLine] ?? 0;
  if (state === 'typing') {
    let rest = typed;
    for (let i = 0; i < lines.length; i++) {
      if (rest <= lengths[i]) { cursorLine = i; cursorChar = rest; break; }
      rest -= lengths[i];
    }
  }

  return (
    <div className="term" data-state={state}>
      <div className="term__bar" aria-hidden="true"><i /><i /><i /></div>
      {lines.map((line, i) => {
        const shown = state === 'typing' ? (i < cursorLine ? lengths[i] : i === cursorLine ? cursorChar : 0) : lengths[i];
        const hasCursor = i === cursorLine;
        return (
          <span className="tl" key={i}>
            {state === 'typing' ? sliceText(line, 0, shown) : line}
            {hasCursor && <i className="caret" />}
            {/* o resto da linha fica reservado, invisível, para nada pular de lugar */}
            {state === 'typing' && shown < lengths[i] && <span className="tl__rest">{sliceText(line, shown)}</span>}
          </span>
        );
      })}
    </div>
  );
}

/** O texto puro de um nó (para saber se a linha é um comando "$ ..."). */
function textOf(node: ReactNode): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (typeof node === 'object' && 'props' in node) return textOf((node.props as { children?: ReactNode }).children);
  return '';
}
