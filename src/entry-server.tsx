import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { HTML_LANG, pathFor, type Lang } from './i18n/lang';
import { META, SHARE_IMAGE, SITE_URL } from './i18n/meta';

/* Usado só no build (scripts/prerender.mjs): gera o HTML de cada idioma para ir direto no index.html. */

export const LANGS: Lang[] = ['pt', 'en'];

export function render(lang: Lang) {
  return renderToString(
    <StrictMode>
      <App lang={lang} />
    </StrictMode>,
  );
}

export function head(lang: Lang) {
  return {
    htmlLang: HTML_LANG[lang],
    title: META.title[lang],
    description: META.description[lang],
    ogDescription: META.ogDescription[lang],
    ogLocale: lang === 'en' ? 'en_US' : 'pt_BR',
    url: SITE_URL + pathFor(lang),
    image: SITE_URL + SHARE_IMAGE[lang],
    alternates: { pt: SITE_URL + pathFor('pt'), en: SITE_URL + pathFor('en') },
  };
}
