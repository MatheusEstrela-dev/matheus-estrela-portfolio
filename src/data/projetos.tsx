import type { ReactNode } from 'react';
import type { Loc, Text, Txt } from '../i18n/lang';

/*
 * PROJETOS: "tamanho" define a largura no grid de 6 colunas
 *   wide = linha inteira, half = metade, third = um terço.
 * "tela" é o que aparece no topo do card: o pipeline animado ou um terminal
 * (cada item do array é uma linha; a última ganha o cursor piscando), em cada idioma.
 */
const NBSP = ' ';

export type PipelineStep = { nome: Text; cmd: string; tempo: string };

export type Projeto = {
  nome: Text;
  tamanho: 'wide' | 'half' | 'third';
  descricao: Txt;
  /** link do código; sem ele, mostra a "nota" no lugar do botão (ex.: repositório privado) */
  repo?: string;
  nota?: Txt;
  tag?: Text;
  status?: Txt;
  tela: { tipo: 'pipeline'; passos: PipelineStep[] } | { tipo: 'terminal'; linhas: Loc<ReactNode[]> };
};

export const PROJETOS: Projeto[] = [
  {
    nome: { pt: 'Novo SDC', en: 'New SDC' },
    tamanho: 'wide',
    status: { pt: 'Em produção no Azure', en: 'In production on Azure' },
    descricao: {
      pt: 'Sistema de gestão de emergências da Defesa Civil de MG: Laravel 12, Octane com Swoole, Vue 3, PostgreSQL, Redis e CI/CD com Jenkins até o Azure.',
      en: 'Emergency management system for the Minas Gerais Civil Defense: Laravel 12, Octane with Swoole, Vue 3, PostgreSQL, Redis and CI/CD with Jenkins all the way to Azure.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/NewSDC',
    tela: {
      tipo: 'pipeline',
      passos: [
        { nome: 'Checkout', cmd: 'git fetch', tempo: '5s' },
        { nome: { pt: 'Instalar', en: 'Install' }, cmd: 'composer', tempo: '41s' },
        { nome: { pt: 'Testar', en: 'Test' }, cmd: 'artisan test', tempo: '1m 12s' },
        { nome: { pt: 'Imagem', en: 'Image' }, cmd: 'docker build', tempo: '1m 30s' },
        { nome: 'Deploy', cmd: 'Azure', tempo: '42s' },
      ],
    },
  },
  {
    // projeto de extensão da PUC Minas (5º período, 2026/1). O repositório da equipe é privado, na organização da PUC
    nome: 'SMC',
    tamanho: 'wide',
    tag: 'Laravel · React · FastAPI',
    descricao: {
      pt: 'Projeto de extensão da PUC Minas: plataforma que centraliza as horas de treinamento dos mais de 6.000 funcionários da SMC, mantenedora da PUC, no lugar de planilhas. Laravel com Octane, React com Inertia, PostgreSQL e FastAPI. Na equipe de 6, fiz o deploy no Azure, a auditoria e a importação de CSV.',
      en: 'PUC Minas extension project: a platform that centralizes training hours for the 6,000+ employees of SMC, the university\'s parent organization, replacing spreadsheets. Laravel with Octane, React with Inertia, PostgreSQL and FastAPI. On the team of 6, I built the Azure deployment, the audit module and the CSV import.',
    },
    nota: { pt: 'Repositório privado da PUC Minas', en: 'Private PUC Minas repository' },
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [
          <><span className="dim">$</span> just up</>,
          <><span className="ok">✓</span> Octane · FrankenPHP</>,
          <><span className="ok">✓</span> CSV · FastAPI</>,
          <><b>→</b> progresso ao vivo no Reverb</>,
        ],
        en: [
          <><span className="dim">$</span> just up</>,
          <><span className="ok">✓</span> Octane · FrankenPHP</>,
          <><span className="ok">✓</span> CSV · FastAPI</>,
          <><b>→</b> live progress over Reverb</>,
        ],
      },
    },
  },
  {
    // projeto destaque da PUC Minas (Eixo 4): cópia pública e sem credenciais do repositório da equipe
    nome: 'Dover',
    tamanho: 'wide',
    tag: 'FastAPI · GraphQL',
    descricao: {
      pt: 'Projeto destaque da PUC Minas: API distribuída em FastAPI e GraphQL (Strawberry) com MongoDB, que conecta clientes a prestadores de serviço, com app mobile, site e dashboard. Liderei a equipe de 6.',
      en: 'PUC Minas featured project: a distributed API in FastAPI and GraphQL (Strawberry) with MongoDB that connects clients to service providers, with a mobile app, website and dashboard. I led the team of 6.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/dover',
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [
          <><span className="dim">$</span> uvicorn app.main:app</>,
          <><span className="ok">✓</span> /graphql · Strawberry</>,
          <><span className="ok">✓</span> FastAPI · MongoDB</>,
          <><b>→</b> pedidos em tempo real</>,
        ],
        en: [
          <><span className="dim">$</span> uvicorn app.main:app</>,
          <><span className="ok">✓</span> /graphql · Strawberry</>,
          <><span className="ok">✓</span> FastAPI · MongoDB</>,
          <><b>→</b> real-time orders</>,
        ],
      },
    },
  },
  {
    nome: 'Hardness IA',
    tamanho: 'half',
    tag: { pt: 'Python · IA', en: 'Python · AI' },
    descricao: {
      pt: 'Lê laudos em PDF e Word, extrai limiares de alerta e cruza hidrologia, meteorologia e geologia no PostGIS.',
      en: 'Reads PDF and Word reports, extracts alert thresholds and cross-references hydrology, meteorology and geology in PostGIS.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/Hardness_Queen',
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [
          <><span className="dim">$</span> python 04_extrair_regras.py</>,
          <><span className="ok">✓</span> 38 trechos lidos</>,
          <><span className="ok">✓</span> 12 regras propostas</>,
          <><b>→</b> fila de revisão humana</>,
        ],
        en: [
          <><span className="dim">$</span> python 04_extrair_regras.py</>,
          <><span className="ok">✓</span> 38 passages read</>,
          <><span className="ok">✓</span> 12 rules proposed</>,
          <><b>→</b> human review queue</>,
        ],
      },
    },
  },
  {
    nome: 'BotPerformance',
    tamanho: 'half',
    tag: 'Python · Locust',
    descricao: {
      pt: 'Testes de carga e documentação de performance do Novo SDC: Swoole contra FrankenPHP, índices e N+1.',
      en: 'Load tests and performance documentation for the New SDC: Swoole vs. FrankenPHP, indexes and N+1.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/BotPerfomance',
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [
          <><span className="dim">$</span> just stress</>,
          <><span className="ok">✓</span> {`load.py ${NBSP.repeat(2)}50 → 1.000`}</>,
          <><span className="ok">✓</span> {`s3.py ${NBSP.repeat(4)}2.000 + WebSocket`}</>,
          <><span className="ok">✓</span> {`max.py ${NBSP.repeat(2)}5.000 usuários`}</>,
        ],
        en: [
          <><span className="dim">$</span> just stress</>,
          <><span className="ok">✓</span> {`load.py ${NBSP.repeat(2)}50 → 1,000`}</>,
          <><span className="ok">✓</span> {`s3.py ${NBSP.repeat(4)}2,000 + WebSocket`}</>,
          <><span className="ok">✓</span> {`max.py ${NBSP.repeat(2)}5,000 users`}</>,
        ],
      },
    },
  },
  {
    nome: 'LinkedinBot',
    tamanho: 'third',
    tag: 'Python',
    descricao: {
      pt: 'Monitora vagas e manda no Telegram as que combinam com o perfil.',
      en: 'Monitors job postings and sends the ones that match the profile to Telegram.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/LinkedinBot',
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [<b>Telegram</b>, <>Vaga: Dev Python pleno</>, <><span className="ok">82 pontos</span> · BH</>],
        en: [<b>Telegram</b>, <>Job: Mid-level Python Dev</>, <><span className="ok">82 points</span> · BH</>],
      },
    },
  },
  {
    nome: 'NextFront',
    tamanho: 'third',
    tag: 'Next.js 15',
    descricao: {
      pt: 'Autenticação com papéis de usuário e admin, Prisma e Docker.',
      en: 'Authentication with user and admin roles, Prisma and Docker.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/NextFront',
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [<>role: <b>ADMIN</b></>, <><span className="ok">✓</span> CRUD de usuários</>, <span className="dim">JWT · cookie HttpOnly</span>],
        en: [<>role: <b>ADMIN</b></>, <><span className="ok">✓</span> User CRUD</>, <span className="dim">JWT · HttpOnly cookie</span>],
      },
    },
  },
  {
    nome: 'DesafioDC',
    tamanho: 'third',
    tag: 'Laravel',
    descricao: {
      pt: 'Desafio técnico full stack para a CEDEC-MG, todo em Docker.',
      en: 'Full stack technical challenge for CEDEC-MG, all in Docker.',
    },
    repo: 'https://github.com/MatheusEstrela-dev/DesafioDC',
    tela: {
      tipo: 'terminal',
      linhas: {
        pt: [<><span className="dim">$</span> just build</>, <><span className="ok">✓</span> nginx · php-fpm · mysql</>, <><b>PHP 8.4</b> + Laravel</>],
        en: [<><span className="dim">$</span> just build</>, <><span className="ok">✓</span> nginx · php-fpm · mysql</>, <><b>PHP 8.4</b> + Laravel</>],
      },
    },
  },
];
