import { useMemo, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';
import { FOTOS, type Foto } from '../../data/fotos';
import { useInView } from '../../hooks/useInView';
import { cx, vars } from '../../lib/css';
import { prefersReducedMotion } from '../../lib/media';
import { useLightbox, type LightboxItem } from '../lightbox/LightboxContext';
import { Filters } from '../ui/Filters';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { PhotoButton } from './PhotoButton';
import './Gallery.css';

const ALL = 'Todas';
const CATS = [ALL, ...new Set(FOTOS.map(f => f.cat).filter(Boolean))];
const COUNTS = Object.fromEntries(CATS.map(c => [c, c === ALL ? FOTOS.length : FOTOS.filter(f => f.cat === c).length]));

export function Gallery() {
  const [cat, setCat] = useState(ALL);
  const [filtered, setFiltered] = useState(false);
  const lightbox = useLightbox();

  const shown = (f: Foto) => cat === ALL || f.cat === cat;
  // o visualizador percorre só as fotos visíveis com o filtro atual
  const visible = useMemo(() => FOTOS.filter(f => f.src && (cat === ALL || f.cat === cat)), [cat]);
  const items: LightboxItem[] = visible.map(f => ({ src: f.src, alt: f.alt, cat: f.cat, cap: f.legenda }));

  // as fotos se reorganizam com uma View Transition, quando o navegador tem
  const choose = (next: string) => {
    const apply = () => flushSync(() => { setCat(next); setFiltered(true); });
    if (document.startViewTransition && !prefersReducedMotion()) document.startViewTransition(apply);
    else apply();
  };

  return (
    <Section id="fotos" eyebrow="/fotos" title="Por trás do código" titleId="fotos-h"
      lead="Defesa Civil, sistemas que construí, as equipes por onde passei e o hardware.">
      <Filters label="Filtrar fotos" options={CATS} value={cat} onChange={choose} counts={COUNTS} />
      <div className="gallery" id="gallery">
        {FOTOS.map((f, i) => f.src
          ? <GalleryPhoto key={f.src} foto={f} index={i} hidden={!shown(f)} forceIn={filtered && shown(f)}
              onOpen={() => lightbox.open(items, visible.indexOf(f))} />
          : <Reveal key={`ph-${i}`} className="photo photo--ph" hidden={!shown(f)} style={{ aspectRatio: '4/3' }}>{f.alt}<br />fotos/…</Reveal>)}
      </div>
    </Section>
  );
}

type PhotoProps = { foto: Foto; index: number; hidden: boolean; forceIn: boolean; onOpen: () => void };

function GalleryPhoto({ foto: f, index, hidden, forceIn, onOpen }: PhotoProps) {
  const [ref, inView] = useInView<HTMLButtonElement>();
  const style = vars(
    { '--d': `${(index % 3) * 80}ms`, '--ph': f.cor ?? '#100e09', ...(f.ratio ? { '--ratio': f.ratio } : {}) },
    { viewTransitionName: `ph${index}` } as CSSProperties,
  );
  return (
    <PhotoButton ref={ref} src={f.src} alt={f.alt} pos={f.pos} label={f.legenda || f.alt} onOpen={onOpen}
      className={cx('reveal', (inView || forceIn) && 'is-in')} style={style} hidden={hidden} fadeIn>
      {f.legenda && <span className="photo__cap" aria-hidden="true"><b>{f.legenda}</b><em>{f.cat}</em></span>}
    </PhotoButton>
  );
}
