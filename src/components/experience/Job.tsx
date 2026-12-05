import type { Ref } from 'react';
import type { Experiencia } from '../../data/experiencias';
import { useInView } from '../../hooks/useInView';
import { cx, stagger } from '../../lib/css';
import { useLightbox, type LightboxItem } from '../lightbox/LightboxContext';
import { PhotoButton } from '../gallery/PhotoButton';
import { Reveal } from '../ui/Reveal';

type Props = { job: Experiencia; lit: boolean; ref?: Ref<HTMLElement> };

/** Uma experiência: empresa e datas à esquerda; fotos, cargo, conquistas e tags à direita. */
export function Job({ job, lit, ref }: Props) {
  const [mainRef, mainIn] = useInView<HTMLDivElement>();
  const [listRef, listIn] = useInView<HTMLUListElement>();
  const lightbox = useLightbox();

  // sem a chave "fotos": nenhuma faixa. Com fotos: [] aparecem três espaços reservados.
  const photos = job.fotos ? (job.fotos.length ? job.fotos : [null, null, null]) : null;
  const items: LightboxItem[] = (job.fotos ?? []).map(f => ({ src: f.src, alt: f.alt, cat: job.empresa }));

  return (
    <article className={cx('step', lit && 'is-lit')} ref={ref}>
      <Reveal className="job__co">
        <span className="job__name">{job.empresa}</span>
        <p className="job__when">{job.periodo}</p>
      </Reveal>
      <div ref={mainRef} className={cx(mainIn && 'is-in')}>
        {photos && (
          <div className={cx('job__photos wipe', mainIn && 'is-in')}>
            {photos.map((f, i) => f
              ? <PhotoButton key={f.src} src={f.src} alt={f.alt} pos={f.pos} onOpen={() => lightbox.open(items, i)} />
              : <div key={i} className="photo photo--ph">{i === 0 ? <>foto do<br />trabalho</> : 'foto'}</div>)}
          </div>
        )}
        <Reveal as="h3" className="job__role">{job.cargo}</Reveal>
        <Reveal as="p" className="job__dates">{job.periodo}</Reveal>
        <ul className={cx('job__list', listIn && 'is-in')} data-stagger ref={listRef}>
          {job.itens.map((item, i) => typeof item === 'string'
            ? <li key={i} style={stagger(i)}>{item}</li>
            : <li key={i} className="todo" style={stagger(i)}>{item.texto}</li>)}
        </ul>
        {job.tags && (
          <Reveal className="job__tags">
            {job.tags.map(t => <span className="chip" key={t}>{t}</span>)}
          </Reveal>
        )}
      </div>
    </article>
  );
}
