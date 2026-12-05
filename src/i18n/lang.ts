/* Idiomas do site. O idioma vem do endereço: "/" é português, "/en/" é inglês. */
export type Lang = 'pt' | 'en';

/** Um texto nas duas línguas. */
export type Txt = { pt: string; en: string };
/** Qualquer coisa nas duas línguas (ex.: as linhas JSX dos terminais). */
export type Loc<T> = { pt: T; en: T };
/** Texto que pode ser igual nas duas línguas (string) ou traduzido ({ pt, en }). */
export type Text = string | Txt;

export const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en' };
export const pathFor = (lang: Lang) => (lang === 'en' ? '/en/' : '/');
export const langFromPath = (pathname: string): Lang => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'pt');

/** Resolve um texto no idioma pedido. */
export const tr = (text: Text, lang: Lang) => (typeof text === 'string' ? text : text[lang]);

/** Chave estável de um texto traduzido (a versão em português), para filtros e keys do React. */
export const keyOf = (text: Text) => (typeof text === 'string' ? text : text.pt);

/** Formata números no jeito de cada língua: 5.000 em português, 5,000 em inglês. */
export const fmtNumber = (n: number, lang: Lang) => n.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR');
