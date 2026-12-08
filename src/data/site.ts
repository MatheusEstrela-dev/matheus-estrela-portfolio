import type { Txt } from '../i18n/lang';

/* Links e textos gerais do site. */
export const SITE = {
  nome: 'Matheus Estrela',
  email: 'omatheusestrela@gmail.com',
  github: 'https://github.com/MatheusEstrela-dev',
  linkedin: 'https://www.linkedin.com/in/matheus-estrela-32072a104/',
  // WhatsApp Business (é para onde vão os botões "Falar comigo"): o número no formato do wa.me
  // (país + DDD + número, só dígitos) e como aparece na dica do botão
  whatsapp: { numero: '553198288722', exibicao: '+55 31 9828-8722' },
};

/* A mensagem que já vem escrita quando o visitante abre o WhatsApp. */
export const WHATSAPP_MSG: Txt = {
  pt: 'Olá, Matheus! Vi seu portfólio e quero conversar.',
  en: 'Hi Matheus! I saw your portfolio and would like to talk.',
};
export const whatsappLink = (text: string) => `https://wa.me/${SITE.whatsapp.numero}?text=${encodeURIComponent(text)}`;

export const NAV_LINKS: Array<{ href: string; label: Txt }> = [
  { href: '#skills', label: { pt: 'Skills', en: 'Skills' } },
  { href: '#projetos', label: { pt: 'Projetos', en: 'Projects' } },
  { href: '#trajetoria', label: { pt: 'Experiência', en: 'Experience' } },
  { href: '#depoimentos', label: { pt: 'Depoimentos', en: 'Testimonials' } },
  { href: '#certificados', label: { pt: 'Certificados', en: 'Certificates' } },
  { href: '#fotos', label: { pt: 'Fotos', en: 'Photos' } },
];

/* Ícones da faixa de tecnologias do hero (arquivos em public/icons/). */
export const STACK = [
  { src: '/icons/laravel.svg', nome: 'Laravel' },
  { src: '/icons/vue.svg', nome: 'Vue' },
  { src: '/icons/python.svg', nome: 'Python' },
  { src: '/icons/docker.svg', nome: 'Docker' },
  { src: '/icons/postgres.svg', nome: 'PostgreSQL' },
  { src: '/icons/azure.svg', nome: 'Azure' },
];
