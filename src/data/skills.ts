import type { Text, Txt } from '../i18n/lang';

/* SKILLS: cada linha leva ao projeto onde isso roda de verdade. */
export type Skill = { cmd: Text; descricao: Txt; href: string };

export const SKILLS: Skill[] = [
  { cmd: 'laravel', href: '#projetos', descricao: {
    pt: 'Sistemas web com Laravel 12, Octane e Swoole, prontos para carga alta.',
    en: 'Web systems with Laravel 12, Octane and Swoole, ready for heavy load.' } },
  { cmd: 'vue', href: '#projetos', descricao: {
    pt: 'Interfaces em Vue 3 com Inertia.js e TypeScript.',
    en: 'Interfaces in Vue 3 with Inertia.js and TypeScript.' } },
  // a API de fluxo do novo SDC (Swagger) está na experiência da Defesa Civil: a linha leva até lá
  { cmd: 'api', href: '#trajetoria', descricao: {
    pt: 'APIs REST documentadas com Swagger e GraphQL, em Laravel, FastAPI e Strawberry, consumidas pelas interfaces em Vue.',
    en: 'REST APIs documented with Swagger, and GraphQL, in Laravel, FastAPI and Strawberry, consumed by Vue interfaces.' } },
  { cmd: { pt: 'automacao', en: 'automation' }, href: '#projetos', descricao: {
    pt: 'Bots em Python com Playwright que trabalham sozinhos e avisam no Telegram.',
    en: 'Python bots with Playwright that work on their own and report on Telegram.' } },
  { cmd: { pt: 'ia-local', en: 'local-ai' }, href: '#projetos', descricao: {
    pt: 'Modelos locais (Qwen 7B) que leem laudos e propõem regras com revisão humana.',
    en: 'Local models (Qwen 7B) that read technical reports and propose rules with human review.' } },
  { cmd: { pt: 'carga', en: 'load' }, href: '#projetos', descricao: {
    pt: 'Testes de carga com Locust: rampa, stress, pico e soak.',
    en: 'Load testing with Locust: ramp, stress, spike and soak.' } },
  { cmd: 'deploy', href: '#projetos', descricao: {
    pt: 'Docker, Jenkins e Azure App Service, do commit à produção.',
    en: 'Docker, Jenkins and Azure App Service, from commit to production.' } },
];
