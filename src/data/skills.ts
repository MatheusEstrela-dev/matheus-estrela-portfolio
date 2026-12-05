/* SKILLS: cada linha leva ao projeto onde isso roda de verdade. */
export type Skill = { cmd: string; descricao: string; href: string };

export const SKILLS: Skill[] = [
  { cmd: 'laravel', descricao: 'Sistemas web com Laravel 12, Octane e Swoole, prontos para carga alta.', href: '#projetos' },
  { cmd: 'vue', descricao: 'Interfaces em Vue 3 com Inertia.js e TypeScript.', href: '#projetos' },
  { cmd: 'automacao', descricao: 'Bots em Python com Playwright que trabalham sozinhos e avisam no Telegram.', href: '#projetos' },
  { cmd: 'ia-local', descricao: 'Modelos locais (Qwen 7B) que leem laudos e propõem regras com revisão humana.', href: '#projetos' },
  { cmd: 'carga', descricao: 'Testes de carga com Locust: rampa, stress, pico e soak.', href: '#projetos' },
  { cmd: 'deploy', descricao: 'Docker, Jenkins e Azure App Service, do commit à produção.', href: '#projetos' },
];
