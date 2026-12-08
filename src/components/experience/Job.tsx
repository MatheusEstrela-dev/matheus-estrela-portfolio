import type { Ref } from 'react';
import type { Experiencia } from '../../data/experiencias';
import { useInView } from '../../hooks/useInView';
import { keyOf } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx, stagger } from '../../lib/css';
import { useLightbox, type LightboxItem } from '../lightbox/LightboxContext';
import { PhotoButton } from '../gallery/PhotoButton';
import { Reveal } from '../ui/Reveal';
import { TypeText } from '../ui/TypeText';

type Props = { job: Experiencia; lit: boolean; ref?: Ref<HTMLElement> };

/**
 * Uma experiência: empresa e datas à esquerda; fotos, cargo, conquistas e tags à direita.
 * O cargo e as conquistas se datilografam uma vez, linha a linha, quando entram na tela (TypeText).
 */
export function Job({ job, lit, ref }: Props) {
  const [mainRef, mainIn] = useInView<HTMLDivElement>();
  const [listRef, listIn] = useInView<HTMLUListElement>();
  const lightbox = useLightbox();
  const { t } = useLang();

  // sem a chave "fotos": nenhuma faixa. Com fotos: [] aparecem três espaços reservados.
  const photos = job.fotos ? (job.fotos.length ? job.fotos : [null, null, null]) : null;
  const items: LightboxItem[] = (job.fotos ?? []).map(f => ({ src: f.src, alt: t(f.alt), cat: job.empresa }));

  return (
    <article className={cx('step', lit && 'is-lit')} ref={ref}>
      <Reveal className="job__co">
        <span className="job__name">{job.empresa}</span>
        <p className="job__when">{t(job.periodo)}</p>
      </Reveal>
      <div ref={mainRef} className={cx(mainIn && 'is-in')}>
        {photos && (
          <div className={cx('job__photos wipe', mainIn && 'is-in')}>
            {photos.map((f, i) => f
              ? <PhotoButton key={f.src} src={f.src} alt={t(f.alt)} pos={f.pos} label={`${t(UI.enlarge)}: ${t(f.alt)}`} onOpen={() => lightbox.open(items, i)} />
              : <div key={i} className="photo photo--ph">{i === 0 ? t(UI.workPhoto) : t(UI.photo)}</div>)}
          </div>
        )}
        <Reveal as="h3" className="job__role"><TypeText text={t(job.cargo)} /></Reveal>
        <Reveal as="p" className="job__dates">{t(job.periodo)}</Reveal>
        <ul className={cx('job__list', listIn && 'is-in')} data-stagger ref={listRef}>
          {job.itens.map((item, i) => 'todo' in item
            ? <li key={i} className="todo" style={stagger(i)}><TypeText text={t(item.texto)} /></li>
            : <li key={i} style={stagger(i)}><TypeText text={t(item)} /></li>)}
        </ul>
        {job.tags && (
          <Reveal className="job__tags">
            {job.tags.map(tag => <span className="chip" key={keyOf(tag)}>{t(tag)}</span>)}
          </Reveal>
        )}
      </div>
    </article>
  );
}
