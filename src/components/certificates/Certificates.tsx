import { useState } from 'react';
import { CERTIFICADOS } from '../../data/certificados';
import { useInView } from '../../hooks/useInView';
import { keyOf } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx, stagger } from '../../lib/css';
import { Filters } from '../ui/Filters';
import { Section } from '../ui/Section';
import { CertCard } from './CertCard';
import './Certificates.css';

const ALL = 'all';
// uma área por filtro, na ordem em que aparecem (a chave é a versão em português)
const AREAS = [...new Map(CERTIFICADOS.map(c => [c.area.pt, c.area])).values()];

export function Certificates() {
  const [area, setArea] = useState(ALL);
  const [ref, inView] = useInView<HTMLDivElement>();
  const { t } = useLang();
  const options = [{ value: ALL, label: t(UI.all) }, ...AREAS.map(a => ({ value: a.pt, label: t(a) }))];

  return (
    <Section id="certificados" eyebrow={t(UI.certsEyebrow)} title={t(UI.certsTitle)} titleId="cert-h" lead={t(UI.certsLead)}>
      <Filters label={t(UI.certsFilter)} options={options} value={area} onChange={setArea} />
      <div className={cx('certs', inView && 'is-in')} data-stagger id="certs" ref={ref}>
        {CERTIFICADOS.map((c, i) => (
          <CertCard key={keyOf(c.titulo)} cert={c} hidden={!(area === ALL || c.area.pt === area)} style={stagger(i)} />
        ))}
      </div>
    </Section>
  );
}
