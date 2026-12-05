import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { withViewTransition } from '../lib/viewTransition';
import { HTML_LANG, langFromPath, pathFor, tr, type Lang, type Text } from './lang';
import { META } from './meta';

type LangApi = {
  lang: Lang;
  /** troca o idioma na hora (sem recarregar) e muda o endereço para / ou /en/ */
  setLang: (lang: Lang) => void;
  /** resolve um texto no idioma atual */
  t: (text: Text) => string;
};

const LangContext = createContext<LangApi | null>(null);

/** A primeira seção da página que ainda aparece na tela (a âncora para não perder o lugar ao trocar de idioma). */
function sectionInView() {
  return [...document.querySelectorAll<HTMLElement>('main > section')].find(s => s.getBoundingClientRect().bottom > 80) ?? null;
}

/** Atualiza o <html lang>, o título e a descrição da aba. */
function applyHead(lang: Lang) {
  document.documentElement.lang = HTML_LANG[lang];
  document.title = META.title[lang];
  document.querySelector('meta[name="description"]')?.setAttribute('content', META.description[lang]);
}

export function LangProvider({ initial, children }: { initial: Lang; children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial);

  const setLang = useCallback((next: Lang) => {
    if (next === lang) return;
    // os textos mudam de tamanho de um idioma para o outro: a seção que está na tela fica no mesmo lugar
    const anchor = sectionInView();
    const before = anchor?.getBoundingClientRect().top ?? 0;
    // a página troca com um fade curto quando o navegador tem View Transitions
    // conteúdo, endereço e título mudam juntos, na mesma etapa
    withViewTransition(() => {
      flushSync(() => setLangState(next));
      if (anchor) window.scrollBy({ top: anchor.getBoundingClientRect().top - before, behavior: 'instant' });
      history.pushState(null, '', pathFor(next) + location.hash);
      applyHead(next);
    });
  }, [lang]);

  // voltar/avançar do navegador entre / e /en/
  useEffect(() => {
    const onPop = () => {
      const next = langFromPath(location.pathname);
      setLangState(next);
      applyHead(next);
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const api = useMemo<LangApi>(() => ({ lang, setLang, t: (text: Text) => tr(text, lang) }), [lang, setLang]);
  return <LangContext.Provider value={api}>{children}</LangContext.Provider>;
}

export function useLang() {
  const api = useContext(LangContext);
  if (!api) throw new Error('useLang precisa estar dentro de <LangProvider>');
  return api;
}
