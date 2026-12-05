import { useEffect, useState, type CSSProperties } from 'react';
import { STATS } from '../../data/stats';
import { useInView } from '../../hooks/useInView';
import { cx, stagger } from '../../lib/css';
import { prefersReducedMotion } from '../../lib/media';
import { Section } from '../ui/Section';
import './Stats.css';

const fmt = (n: number) => n.toLocaleString('pt-BR');

export function Stats() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Section eyebrow="/carga" title="O NewSDC, testado antes da crise" titleId="stats-h">
      <div className={cx('stats', inView && 'is-in')} data-stagger ref={ref}>
        {STATS.map((s, i) => <StatItem key={s.legenda} value={s.valor} label={s.legenda} start={inView} index={i} style={stagger(i)} />)}
      </div>
    </Section>
  );
}

type ItemProps = { value: number; label: string; start: boolean; index: number; style?: CSSProperties };

/** Um número que conta do zero até o valor uma vez, quando o grupo entra na tela. */
function StatItem({ value, label, start, index, style }: ItemProps) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!start || prefersReducedMotion()) return;
    const t0 = performance.now() + index * 90;
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, Math.max(0, (now - t0) / duration));
      setShown(Math.round(value * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    setShown(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, value, index]);

  return (
    <div className="stat" style={style}>
      <div className="stat__n">{fmt(shown)}</div>
      <p>{label}</p>
    </div>
  );
}
