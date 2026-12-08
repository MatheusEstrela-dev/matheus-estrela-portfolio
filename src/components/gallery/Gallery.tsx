import { useMemo, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { FOTOS, type Foto } from '../../data/fotos';
import { useInView } from '../../hooks/useInView';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx, vars } from '../../lib/css';
import { withViewTransition } from '../../lib/viewTransition';
import { useLightbox, type LightboxItem } from '../lightbox/LightboxContext';
import { Filters } from '../ui/Filters';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { PhotoButton } from './PhotoButton';
import './Gallery.css';

const ALL = 'all';
// uma categoria por filtro, na ordem em que aparecem (a chave é a versão em português)
const CATS = [...new Map(FOTOS.map(f => [f.cat.pt, f.cat])).values()];
const count = (key: string) => FOTOS.filter(f => f.cat.pt === key).length;

export function Gallery() {
  const [cat, setCat] = useState(ALL);
  const [filtered, setFiltered] = useState(false);
  const lightbox = useLightbox();
  const { t } = useLang();

  const shown = (f: Foto) => cat === ALL || f.cat.pt === cat;
  // o visualizador percorre só as fotos visíveis com o filtro atual
  const visible = useMemo(() => FOTOS.filter(f => f.src && (cat === ALL || f.cat.pt === cat)), [cat]);
  const items: LightboxItem[] = visible.map(f => ({ src: f.src, alt: t(f.alt), cat: t(f.cat), cap: f.legenda && t(f.legenda) }));
  const options = [
    { value: ALL, label: t(UI.allFem), count: FOTOS.length },
    ...CATS.map(c => ({ value: c.pt, label: t(c), count: count(c.pt) })),
  ];

  // as fotos se reorganizam com uma View Transition, quando o navegador tem
  const choose = (next: string) => {
    withViewTransition(() => flushSync(() => { setCat(next); setFiltered(true); }));
  };

  return (
    <Section id="fotos" eyebrow={t(UI.photosEyebrow)} title={t(UI.photosTitle)} titleId="fotos-h" lead={t(UI.photosLead)}>
      <Filters label={t(UI.photosFilter)} options={options} value={cat} onChange={choose} />
      <div className="gallery" id="gallery">
        {FOTOS.map((f, i) => f.src
          ? <GalleryPhoto key={f.src} foto={f} index={i} hidden={!shown(f)} forceIn={filtered && shown(f)}
              onOpen={() => lightbox.open(items, visible.indexOf(f))} />
          : <Reveal key={`ph-${i}`} className="photo photo--ph" hidden={!shown(f)} style={{ aspectRatio: '4/3' }}>{t(f.alt)}<br />fotos/…</Reveal>)}
      </div>
    </Section>
  );
}

type PhotoProps = { foto: Foto; index: number; hidden: boolean; forceIn: boolean; onOpen: () => void };

function GalleryPhoto({ foto: f, index, hidden, forceIn, onOpen }: PhotoProps) {
  const [ref, inView] = useInView<HTMLButtonElement>();
  const { t } = useLang();
  const style = vars(
    { '--d': `${(index % 3) * 80}ms`, '--ph': f.cor ?? '#100e09', ...(f.ratio ? { '--ratio': f.ratio } : {}) },
    { viewTransitionName: `ph${index}` } as CSSProperties,
  );
  const caption = f.legenda ? t(f.legenda) : '';
  return (
    <PhotoButton ref={ref} src={f.src} alt={t(f.alt)} pos={f.pos} label={caption ? `${caption} ${t(f.cat)}. ${t(UI.enlarge)}` : `${t(UI.enlarge)}: ${t(f.alt)}`} onOpen={onOpen}
      className={cx('reveal', (inView || forceIn) && 'is-in')} style={style} hidden={hidden} fadeIn>
      {caption && <span className="photo__cap" aria-hidden="true"><b>{caption}</b>{' '}<em>{t(f.cat)}</em></span>}
    </PhotoButton>
  );
}
