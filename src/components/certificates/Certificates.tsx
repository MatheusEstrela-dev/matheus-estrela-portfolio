import { useState } from 'react';
import { CERTIFICADOS } from '../../data/certificados';
import { useInView } from '../../hooks/useInView';
import { cx, stagger } from '../../lib/css';
import { Filters } from '../ui/Filters';
import { Section } from '../ui/Section';
import { CertCard } from './CertCard';
import './Certificates.css';

const ALL = 'Todos';
const AREAS = [ALL, ...new Set(CERTIFICADOS.map(c => c.area))];

export function Certificates() {
  const [area, setArea] = useState(ALL);
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Section id="certificados" eyebrow="/certificados" title="Certificados que você pode conferir" titleId="cert-h"
      lead="Os que têm link abrem a validação direto no site de quem emitiu.">
      <Filters label="Filtrar certificados" options={AREAS} value={area} onChange={setArea} />
      <div className={cx('certs', inView && 'is-in')} data-stagger id="certs" ref={ref}>
        {CERTIFICADOS.map((c, i) => (
          <CertCard key={c.titulo} cert={c} hidden={!(area === ALL || c.area === area)} style={stagger(i)} />
        ))}
      </div>
    </Section>
  );
}
