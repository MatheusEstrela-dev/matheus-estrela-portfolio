import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { HTML_LANG, pathFor, type Lang } from './i18n/lang';
import { META, SHARE_IMAGE, SITE_URL } from './i18n/meta';
import { SITE } from './data/site';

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
    jsonLd: personJsonLd(lang),
  };
}

/**
 * Dados estruturados (schema.org) para o Google entender que o site é da pessoa Matheus Estrela:
 * nome, cargo, onde trabalha e estudou, e os perfis oficiais (sameAs). Ajuda a aparecer em primeiro
 * quando pesquisam o seu nome.
 */
function personJsonLd(lang: Lang) {
  const url = SITE_URL + pathFor(lang);
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE.nome,
        url,
        image: `${SITE_URL}/fotos/perfil.webp`,
        jobTitle: META.jobTitle[lang],
        description: META.description[lang],
        email: `mailto:${SITE.email}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Belo Horizonte', addressRegion: 'MG', addressCountry: 'BR' },
        worksFor: { '@type': 'GovernmentOrganization', name: 'Coordenadoria Estadual de Defesa Civil de Minas Gerais (CEDEC-MG)' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Pontifícia Universidade Católica de Minas Gerais (PUC Minas)' },
        knowsAbout: ['Arquitetura de software', 'Laravel', 'Vue.js', 'React', 'Python', 'FastAPI', 'GraphQL', 'Docker', 'PostgreSQL', 'Azure', 'Power BI'],
        sameAs: [SITE.linkedin, SITE.github],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL + '/',
        name: SITE.nome,
        inLanguage: [HTML_LANG.pt, HTML_LANG.en],
        author: { '@id': `${SITE_URL}/#person` },
      },
    ],
  };
  // "</" dentro do JSON fecharia o <script> antes da hora
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
