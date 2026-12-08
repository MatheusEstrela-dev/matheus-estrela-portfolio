import type { MouseEvent } from 'react';
import { HTML_LANG, pathFor, type Lang } from '../../i18n/lang';
import { useLang } from '../../i18n/LangContext';
import { UI } from '../../i18n/ui';
import './LangSwitch.css';

const OPTIONS: Array<{ lang: Lang; label: string; name: string }> = [
  { lang: 'pt', label: 'PT', name: 'Português' },
  { lang: 'en', label: 'EN', name: 'English' },
];

/**
 * O switch PT | EN do menu. São links de verdade (/ e /en/), então funcionam até sem JavaScript;
 * com JavaScript a troca é na hora, sem recarregar, mantendo a posição na página.
 */
export function LangSwitch() {
  const { lang, setLang, t } = useLang();

  const onClick = (next: Lang) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // abrir em nova aba continua funcionando
    e.preventDefault();
    setLang(next);
  };

  return (
    <nav className="lang" data-lang={lang} aria-label={t(UI.langLabel)}>
      <span className="lang__thumb" aria-hidden="true" />
      {OPTIONS.map(o => (
        <a
          key={o.lang}
          href={pathFor(o.lang)}
          hrefLang={HTML_LANG[o.lang]}
          lang={HTML_LANG[o.lang]}
          title={o.name}
          aria-current={o.lang === lang ? 'true' : undefined}
          onClick={onClick(o.lang)}
        >
          {o.label}
          <span className="sr-only"> · {o.name}</span>
        </a>
      ))}
    </nav>
  );
}
