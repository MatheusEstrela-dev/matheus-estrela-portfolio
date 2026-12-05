import type { CSSProperties } from 'react';
import { DEPOIMENTOS, type Depoimento } from '../../data/depoimentos';
import { SITE } from '../../data/site';
import { useInView } from '../../hooks/useInView';
import { HTML_LANG } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx, stagger } from '../../lib/css';
import { Section } from '../ui/Section';
import './Testimonials.css';

export function Testimonials() {
  const [ref, inView] = useInView<HTMLDivElement>();
  const { t } = useLang();
  return (
    <Section id="depoimentos" eyebrow={t(UI.quotesEyebrow)} title={t(UI.quotesTitle)} titleId="depoimentos-h"
      lead={<>{t(UI.quotesLeadBefore)} <a href={SITE.linkedin} target="_blank" rel="noopener">LinkedIn</a>.</>}>
      <div className={cx('quotes', inView && 'is-in')} data-stagger id="quotes" ref={ref}>
        {DEPOIMENTOS.map((d, i) => <Quote key={d.nome} depoimento={d} style={stagger(i)} />)}
      </div>
    </Section>
  );
}

const initials = (name: string) =>
  name.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();

function Quote({ depoimento: d, style }: { depoimento: Depoimento; style?: CSSProperties }) {
  const { lang, t } = useLang();
  return (
    <figure className={cx('quote', d.destaque && 'quote--feature')} style={style}>
      <span className="quote__mark" aria-hidden="true">“</span>
      {/* o depoimento fica nas palavras de quem escreveu; o lang avisa o leitor de tela quando é outra língua */}
      <blockquote lang={d.lang !== lang ? HTML_LANG[d.lang] : undefined}>
        {d.texto.map((p, i) => <p key={i}>{p}</p>)}
      </blockquote>
      <figcaption className="quote__who">
        <span className={cx('quote__av', d.foto && 'quote__av--photo')} aria-hidden="true">
          {d.foto ? <img src={d.foto} alt="" width={42} height={42} loading="lazy" decoding="async" /> : initials(d.nome)}
        </span>
        <span>
          <span className="quote__name">
            {d.linkedin ? <a href={d.linkedin} target="_blank" rel="noopener" title="LinkedIn">{d.nome}</a> : d.nome}
          </span>
          <span className="quote__role">{t(d.cargo)}</span>
          <span className="quote__ctx">{t(d.contexto)}</span>
        </span>
      </figcaption>
    </figure>
  );
}
