import type { Lang, Txt } from './lang';

/**
 * Endereço público do site, sem barra no final. TROQUE AQUI se mudar para um domínio próprio:
 * ele vai nas tags de compartilhamento (LinkedIn, WhatsApp), no canonical e nos hreflang.
 */
export const SITE_URL = 'https://matheusestrela.dev';

/** Imagem de prévia (1200x630) de cada idioma, em public/. */
export const SHARE_IMAGE: Record<Lang, string> = { pt: '/share.jpg', en: '/share-en.jpg' };

/* Título e descrição da página em cada idioma (vão no <head> e nos cartões de compartilhamento). */
export const META: Record<'title' | 'description' | 'ogDescription' | 'jobTitle', Txt> = {
  jobTitle: {
    pt: 'Arquiteto de software e desenvolvedor full stack',
    en: 'Software architect and full stack developer',
  },
  title: {
    pt: 'Matheus Estrela: arquiteto de software e dev full stack',
    en: 'Matheus Estrela: software architect and full stack developer',
  },
  description: {
    pt: 'Portfólio de Matheus Estrela, dev full stack e arquiteto de software do novo sistema da Defesa Civil de Minas Gerais, em Laravel, Vue e Swoole.',
    en: 'Portfolio of Matheus Estrela, full stack developer and software architect of the new Minas Gerais Civil Defense system, built with Laravel, Vue and Swoole.',
  },
  ogDescription: {
    pt: 'Arquiteto do novo SDC, o sistema da Defesa Civil de Minas Gerais, em Laravel, Vue e Swoole.',
    en: 'Architect of the new SDC, the Minas Gerais Civil Defense system, built with Laravel, Vue and Swoole.',
  },
};
