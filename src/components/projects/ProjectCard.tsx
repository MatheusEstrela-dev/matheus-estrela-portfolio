import { useRef, type PointerEvent } from 'react';
import type { Projeto } from '../../data/projetos';
import { useInView } from '../../hooks/useInView';
import { cx, vars } from '../../lib/css';
import { canHover } from '../../lib/media';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { GitHub } from '../ui/Icons';
import { Pipeline } from './Pipeline';
import { Terminal } from './Terminal';

type Props = { projeto: Projeto; delay: number };

export function ProjectCard({ projeto: p, delay }: Props) {
  const [ref, inView] = useInView<HTMLElement>();
  const { lang, t } = useLang();
  const raf = useRef(0);

  // a luz dourada segue o ponteiro (só mouse e caneta), atualizada no máximo uma vez por quadro
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!canHover()) return;
    const card = e.currentTarget;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    if (raf.current) return;
    raf.current = requestAnimationFrame(() => {
      raf.current = 0;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
    });
  };

  const d = delay ? vars({ '--d': `${delay}ms` }) : undefined;

  return (
    <article
      ref={ref}
      className={cx('proj', p.tamanho === 'wide' && 'proj--wide', p.tamanho === 'third' && 'proj--third', 'reveal', inView && 'is-in')}
      style={d}
      onPointerMove={onPointerMove}
    >
      <div className={cx('proj__shot wipe', inView && 'is-in')} style={d} aria-hidden="true">
        {p.tela.tipo === 'pipeline' ? <Pipeline steps={p.tela.passos} /> : <Terminal lines={p.tela.linhas[lang]} play={inView} />}
      </div>
      <div className="proj__body">
        <div className="proj__top">
          <span className="proj__name">{t(p.nome)}</span>
          {p.status
            ? <span className="proj__status"><i aria-hidden="true" />{t(p.status)}</span>
            : p.tag && <span className="proj__tag">{t(p.tag)}</span>}
        </div>
        <p>{t(p.descricao)}</p>
        <div className="proj__links">
          {p.repo
            ? <a target="_blank" rel="noopener" href={p.repo}><GitHub />{t(UI.viewCode)}</a>
            : p.nota && <span className="proj__note">{t(p.nota)}</span>}
        </div>
      </div>
    </article>
  );
}
