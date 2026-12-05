import type { ReactNode } from 'react';
import { Reveal } from './Reveal';
import './Section.css';

type Props = {
  id?: string;
  /** o rótulo dourado em mono acima do título, ex.: "/skills" */
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  lead?: ReactNode;
  children: ReactNode;
};

/** Uma seção padrão do site: eyebrow + título + texto de apoio, e o conteúdo abaixo. */
export function Section({ id, eyebrow, title, titleId, lead, children }: Props) {
  return (
    <section className="section" id={id} aria-labelledby={titleId}>
      <div className="wrap">
        <Reveal className="section-head">
          <p className="eyebrow">{eyebrow}</p>
          <h2 id={titleId}>{title}</h2>
          {lead && <p>{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
