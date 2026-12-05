import type { CSSProperties } from 'react';
import { DEPOIMENTOS, type Depoimento } from '../../data/depoimentos';
import { SITE } from '../../data/site';
import { useInView } from '../../hooks/useInView';
import { cx, stagger } from '../../lib/css';
import { Section } from '../ui/Section';
import './Testimonials.css';

export function Testimonials() {
  const [ref, inView] = useInView<HTMLDivElement>();
  return (
    <Section id="depoimentos" eyebrow="/depoimentos" title="O que diz quem trabalhou comigo" titleId="depoimentos-h"
      lead={<>Recomendações publicadas no meu <a href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn</a>.</>}>
      <div className={cx('quotes', inView && 'is-in')} data-stagger id="quotes" ref={ref}>
        {DEPOIMENTOS.map((d, i) => <Quote key={d.nome} depoimento={d} style={stagger(i)} />)}
      </div>
    </Section>
  );
}

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();

function Quote({ depoimento: d, style }: { depoimento: Depoimento; style?: CSSProperties }) {
  return (
    <figure className={cx('quote', d.destaque && 'quote--feature')} style={style}>
      <span className="quote__mark" aria-hidden="true">“</span>
      <blockquote lang={d.lang}>
        {d.texto.map((t, i) => <p key={i}>{t}</p>)}
      </blockquote>
      <figcaption className="quote__who">
        <span className="quote__av" aria-hidden="true">{initials(d.nome)}</span>
        <span>
          <span className="quote__name">{d.nome}</span>
          <span className="quote__role">{d.cargo}</span>
          <span className="quote__ctx">{d.contexto}</span>
        </span>
      </figcaption>
    </figure>
  );
}
