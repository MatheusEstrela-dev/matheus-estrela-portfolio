import { useState } from 'react';
import { useScrollFrame } from '../../hooks/useScrollFrame';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import { cx } from '../../lib/css';
import { prefersReducedMotion } from '../../lib/media';
import { ArrowUp } from '../ui/Icons';
import './BackToTop.css';

/**
 * A setinha flutuante de "voltar ao topo" (só no celular e tablet, pelo CSS).
 * Aparece depois que o visitante rolou umas três telas e fica até o fim da página.
 */
export function BackToTop() {
  const { t } = useLang();
  const [visible, setVisible] = useState(false);

  useScrollFrame(vh => setVisible(window.scrollY > vh * 3));

  const goTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    // o foco volta para o começo da página, para quem navega pelo teclado ou leitor de tela
    document.querySelector<HTMLElement>('.logo')?.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={cx('to-top', visible && 'is-visible')} aria-label={t(UI.backToTop)} title={t(UI.backToTop)} onClick={goTop}>
      <ArrowUp />
    </button>
  );
}
