/* Números do teste de carga do NewSDC: contam do zero quando aparecem na tela. */
export type Stat = { valor: number; legenda: string };

export const STATS: Stat[] = [
  { valor: 5000, legenda: 'usuários no teste máximo' },
  { valor: 2000, legenda: 'usuários com WebSocket no plano S3' },
  { valor: 7, legenda: 'cenários de carga no Locust' },
  { valor: 13, legenda: 'melhorias priorizadas pelos testes' },
];
