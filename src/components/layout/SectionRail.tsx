import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS } from '../../data/site';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import type { Txt } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx, vars } from '../../lib/css';
import './SectionRail.css';

// tamanho de cada traço: lembra o comprimento de cada seção, como um mini-mapa da página.
// Fechado, o maior (com o da seção atual crescido) cabe na margem de 24px, sem cruzar os cards.
const LEN: Record<string, number> = {
  '#topo': 6, '#skills': 7, '#projetos': 10, '#trajetoria': 10,
  '#depoimentos': 9, '#certificados': 6, '#fotos': 8, '#contato': 5,
};
const SECTIONS: Array<{ href: string; label: Txt }> = [
  { href: '#topo', label: UI.railHome },
  ...NAV_LINKS,
  { href: '#contato', label: UI.railContact },
];
const HREFS = SECTIONS.map(s => s.href);

/**
 * Índice lateral do celular (no desktop o menu do topo já tem as abas): um traço cinza por seção,
 * discreto, na borda direita. O da seção atual fica mais longo. Aparece depois da primeira tela.
 * Ao tocar, abre a lista com os nomes ao lado dos traços (a atual em dourado); tocar num nome
 * leva até a seção. Fecha tocando fora, com Esc ou rolando a página.
 */
export function SectionRail() {
  const { t } = useLang();
  const active = useActiveSection(HREFS);
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const openedAt = useRef(0); // onde a página estava quando abriu

  useScrollFrame(vh => {
    const y = window.scrollY;
    setShown(y > vh * 0.6);
    // rolou com a lista aberta: ela sai da frente
    if (open && Math.abs(y - openedAt.current) > 48) setOpen(false);
  });

  useEffect(() => {
    if (!open) return;
    openedAt.current = window.scrollY;
    // o foco vai para a seção atual (para teclado e leitor de tela)
    list.current?.querySelector<HTMLElement>('[aria-current]')?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggle.current?.focus({ preventScroll: true }); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <nav className={cx('rail', shown && 'is-shown', open && 'is-open')} aria-label={t(UI.railLabel)}>
      <div className="rail__scrim" onClick={() => setOpen(false)} aria-hidden="true" />

      {/* fechado: só os traços. O botão inteiro é a área de toque (os traços sozinhos seriam pequenos demais) */}
      <button ref={toggle} type="button" className="rail__toggle" onClick={() => setOpen(true)}
        aria-label={t(UI.railOpen)} aria-expanded={open} aria-controls="rail-list" tabIndex={shown && !open ? 0 : -1}>
        {SECTIONS.map(s => (
          <i key={s.href} className={cx('rail__dash', s.href === active && 'is-current')} style={vars({ '--len': `${LEN[s.href]}px` })} />
        ))}
      </button>

      {/* aberto: os nomes ao lado dos traços */}
      <ul id="rail-list" className="rail__list" ref={list} inert={!open}>
        {SECTIONS.map(s => (
          <li key={s.href}>
            <a href={s.href} aria-current={s.href === active ? 'true' : undefined} onClick={() => setOpen(false)}>
              <span>{t(s.label)}</span>
              <i className="rail__dash" style={vars({ '--len': `${LEN[s.href]}px` })} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
