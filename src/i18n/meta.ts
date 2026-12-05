import type { Txt } from './lang';

/* Título e descrição da página em cada idioma (vão no <head> e nos cartões de compartilhamento). */
export const META: Record<'title' | 'description' | 'ogDescription', Txt> = {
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
