import { useRef, useState } from 'react';
import { EXPERIENCIAS } from '../../data/experiencias';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { prefersReducedMotion } from '../../lib/media';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { Section } from '../ui/Section';
import { Job } from './Job';
import './Experience.css';

/** A linha do tempo: a linha dourada acompanha o meio da tela e acende cada experiência que passa. */
export function Experience() {
  const road = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLElement>(null);
  const steps = useRef<HTMLElement[]>([]);
  // começa em 0 no servidor e no navegador (o HTML pré-renderizado tem que bater com o React)
  const [lit, setLit] = useState(0);
  const { t } = useLang();

  useScrollFrame(vh => {
    // com menos movimento pedido, tudo já aparece aceso e a linha fica cheia (pelo CSS)
    if (prefersReducedMotion()) { setLit(EXPERIENCIAS.length); return; }
    if (!road.current || !fill.current) return;
    const rr = road.current.getBoundingClientRect();
    const q = Math.min(1, Math.max(0, (vh * 0.6 - rr.top) / rr.height));
    fill.current.style.transform = `scaleY(${q.toFixed(4)})`;
    const lineY = rr.top + q * rr.height;
    setLit(steps.current.filter(s => s.getBoundingClientRect().top + 14 <= lineY).length);
  });

  return (
    <Section id="trajetoria" eyebrow={t(UI.xpEyebrow)} title={t(UI.xpTitle)} titleId="trajetoria-h">
      <div className="road" id="xp" ref={road}>
        <div className="road__line" aria-hidden="true"><i ref={fill} /></div>
        {EXPERIENCIAS.map((job, i) => (
          <Job key={job.empresa} job={job} lit={i < lit} ref={el => { if (el) steps.current[i] = el; }} />
        ))}
      </div>
    </Section>
  );
}
