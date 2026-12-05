import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { prefersReducedMotion } from '../../lib/media';
import { ChevronLeft, ChevronRight, Close } from '../ui/Icons';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { LightboxContext, type LightboxItem } from './LightboxContext';
import './Lightbox.css';

/**
 * O visualizador de fotos. Percorre só as fotos que o visitante está vendo
 * (a galeria com o filtro atual, ou a faixa de fotos de uma experiência).
 * Setas do teclado, botões, clique fora para fechar e arrastar no toque.
 */
export function LightboxProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const direction = useRef(0);
  const pointerX = useRef<number | null>(null);
  const [items, setItems] = useState<LightboxItem[]>([]);
  const [at, setAt] = useState(0);
  const { t } = useLang();

  const open = useCallback((list: LightboxItem[], index: number) => {
    direction.current = 0;
    flushSync(() => { setItems(list); setAt(Math.max(0, index)); });
    dialog.current?.showModal();
  }, []);

  const step = (d: number) => {
    if (items.length < 2) return;
    direction.current = d;
    setAt(a => (a + d + items.length) % items.length);
  };

  // a foto nova desliza do lado de onde veio; as vizinhas já ficam carregadas
  useEffect(() => {
    if (!items.length) return;
    const d = direction.current;
    if (d && img.current && !prefersReducedMotion()) {
      img.current.animate(
        [{ opacity: 0, transform: `translateX(${d * 28}px)` }, { opacity: 1, transform: 'none' }],
        { duration: 240, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' },
      );
    }
    [items[(at + 1) % items.length], items[(at - 1 + items.length) % items.length]].forEach(n => {
      if (n) new Image().src = n.src;
    });
  }, [at, items]);

  const api = useMemo(() => ({ open }), [open]);
  const current = items[at];

  return (
    <LightboxContext.Provider value={api}>
      {children}
      <dialog
        className="lightbox"
        id="lightbox"
        aria-label={t(UI.lightboxLabel)}
        ref={dialog}
        onKeyDown={e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); }}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}
      >
        <figure className="lb">
          <div
            className="lb__stage"
            onPointerDown={e => { pointerX.current = e.clientX; }}
            onPointerUp={e => {
              if (pointerX.current === null) return;
              const dx = e.clientX - pointerX.current;
              pointerX.current = null;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            }}
          >
            <img className="lb__img" ref={img} src={current?.src} alt={current?.alt ?? ''} />
          </div>
          <figcaption className="lb__bar">
            <span className="lb__text">
              <em className="lb__cat">{current?.cat ?? ''}</em>
              <span className="lb__cap">{current?.cap || current?.alt}</span>
            </span>
            <span className="lb__count" aria-live="polite">{items.length > 1 ? `${at + 1} / ${items.length}` : ''}</span>
          </figcaption>
        </figure>
        <button className="lb__nav lb__nav--prev" type="button" aria-label={t(UI.prevPhoto)} hidden={items.length < 2} onClick={() => step(-1)}><ChevronLeft /></button>
        <button className="lb__nav lb__nav--next" type="button" aria-label={t(UI.nextPhoto)} hidden={items.length < 2} onClick={() => step(1)}><ChevronRight /></button>
        <button className="lightbox__close" type="button" aria-label={t(UI.close)} onClick={() => dialog.current?.close()}><Close /></button>
      </dialog>
    </LightboxContext.Provider>
  );
}
