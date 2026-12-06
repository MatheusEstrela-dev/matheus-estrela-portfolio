import { useEffect, useState } from 'react';
import type { PipelineStep } from '../../data/projetos';
import { useInView } from '../../hooks/useInView';
import { cx, vars } from '../../lib/css';
import { prefersReducedMotion } from '../../lib/media';
import { keyOf } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import './Pipeline.css';

const RUN = 1400;  // tempo de cada etapa rodando
const HOLD = 2200; // pausa com tudo verde antes de recomeçar

/**
 * O pipeline do Novo SDC: roda etapa por etapa enquanto está na tela, segura tudo verde e recomeça.
 * "current" é a etapa rodando; as anteriores estão prontas. current = passos.length: tudo pronto.
 */
export function Pipeline({ steps }: { steps: PipelineStep[] }) {
  const [ref, visible] = useInView<HTMLDivElement>({ threshold: 0.4, rootMargin: '0px', once: false });
  const [current, setCurrent] = useState(steps.length);
  const { t } = useLang();

  useEffect(() => {
    if (!visible || prefersReducedMotion()) return;
    let timer = 0;
    let k = 0;
    const tick = () => {
      setCurrent(k);
      if (k < steps.length) { k++; timer = window.setTimeout(tick, RUN); }
      else timer = window.setTimeout(() => { k = 0; tick(); }, HOLD);
    };
    tick();
    return () => clearTimeout(timer);
  }, [visible, steps.length]);

  return (
    <div className="pipe" ref={ref} style={vars({ '--run': `${RUN}ms` })}>
      {steps.map((s, i) => {
        const done = i < current;
        const running = i === current;
        return (
          <div className={cx('pipe__step', done && 'is-done', running && 'is-run')} key={keyOf(s.nome)}>
            <strong>{t(s.nome)}</strong>{s.cmd}
            <div className="pipe__bar"><i /></div>
            <em>{done ? s.tempo : running ? t(UI.running) : t(UI.queued)}</em>
          </div>
        );
      })}
    </div>
  );
}
