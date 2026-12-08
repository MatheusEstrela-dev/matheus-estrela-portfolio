import { useEffect, useRef } from 'react';
import { requestScrollFrame, useScrollFrame } from '../../hooks/useScrollFrame';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { prefersReducedMotion } from '../../lib/media';
import './Statement.css';

/** A frase fica presa na tela e as palavras acendem uma a uma conforme a rolagem. */
export function Statement() {
  const { lang, t } = useLang();
  const section = useRef<HTMLElement>(null);
  const words = useRef<HTMLSpanElement[]>([]);
  const parts = t(UI.statement).split(/(\s+)/);

  useScrollFrame(vh => {
    const el = section.current;
    if (!el || prefersReducedMotion()) return;
    // ao trocar de idioma a frase muda de tamanho: só valem as palavras que estão na página
    const live = words.current.filter(w => w.isConnected);
    // 0 quando o topo da seção encosta no topo da tela, 1 quando o trecho preso termina
    const r = el.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (-r.top / (r.height - vh)) * 1.15));
    const lit = p * live.length;
    live.forEach((w, i) => {
      w.style.opacity = (0.38 + 0.62 * Math.min(1, Math.max(0, lit - i))).toFixed(3);
    });
  });

  // frase nova (outro idioma): acende as palavras já no ponto da rolagem em que o visitante está
  useEffect(() => { requestScrollFrame(); }, [lang]);

  let w = 0;
  return (
    <section className="statement" aria-label={t(UI.statementLabel)} ref={section}>
      <div className="statement__pin">
        <div className="wrap">
          <p className="statement__text" key={lang}>
            {parts.map((part, i) => {
              if (/^\s+$/.test(part)) return part;
              const index = w++;
              return <span className="w" key={i} ref={el => { if (el) words.current[index] = el; }}>{part}</span>;
            })}
          </p>
          <p className="statement__src">{t(UI.statementSrc)} <b>Hardness IA</b></p>
        </div>
      </div>
    </section>
  );
}
