import type { Txt } from '../i18n/lang';

/* Números do teste de carga do Novo SDC: contam do zero quando aparecem na tela. */
export type Stat = { valor: number; legenda: Txt };

export const STATS: Stat[] = [
  { valor: 5000, legenda: { pt: 'usuários simultâneos no teste máximo', en: 'concurrent users in the peak test' } },
  { valor: 2000, legenda: { pt: 'usuários com WebSocket no plano S3', en: 'users with WebSocket on the S3 plan' } },
  { valor: 7, legenda: { pt: 'cenários de carga no Locust', en: 'load scenarios in Locust' } },
  { valor: 13, legenda: { pt: 'melhorias priorizadas pelos testes', en: 'improvements prioritized by the tests' } },
];
