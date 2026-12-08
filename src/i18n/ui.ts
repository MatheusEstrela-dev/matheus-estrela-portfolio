import type { Txt } from './lang';

/*
 * Textos fixos da interface, em português e inglês.
 * O conteúdo (projetos, experiências, certificados, fotos...) fica em src/data/, também nas duas línguas.
 */
export const UI = {
  // geral
  skip: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  logoLabel: { pt: 'matheus.dev, voltar ao início', en: 'matheus.dev, back to top' },
  navLabel: { pt: 'Principal', en: 'Main' },
  langLabel: { pt: 'Idioma', en: 'Language' },
  talk: { pt: 'Falar comigo', en: 'Get in touch' },
  backToTop: { pt: 'Voltar ao topo', en: 'Back to top' },
  // índice lateral do celular (SectionRail)
  railLabel: { pt: 'Seções da página', en: 'Page sections' },
  railOpen: { pt: 'Ir para uma seção', en: 'Jump to a section' },
  railHome: { pt: 'Início', en: 'Home' },
  railContact: { pt: 'Contato', en: 'Contact' },
  emailSubject: { pt: 'Contato pelo portfólio', en: 'Contact from your portfolio' },
  emailLabel: { pt: 'Enviar e-mail para', en: 'Send an e-mail to' },
  talkWhatsapp: { pt: 'Falar comigo no WhatsApp', en: 'Get in touch on WhatsApp' },

  // hero
  heroEyebrow: { pt: 'Belo Horizonte, MG · Pós-graduado em Arquitetura de Software pela PUC Minas', en: 'Belo Horizonte, Brazil · Postgraduate in Software Architecture, PUC Minas' },
  heroLine1: { pt: 'Sistemas que', en: 'Systems that' },
  heroLine2: { pt: 'não podem cair,', en: "can't go down," },
  heroLine3: { pt: 'do código ao deploy.', en: 'from code to deploy.' },
  seeProjects: { pt: 'Ver projetos', en: 'See projects' },
  stackLabel: { pt: 'Tecnologias principais', en: 'Main technologies' },
  portraitAlt: { pt: 'Matheus Estrela de blazer azul-marinho, sorrindo', en: 'Matheus Estrela in a navy blazer, smiling' },
  awardChip: { pt: 'Projeto destaque · PUC Minas', en: 'Featured project · PUC Minas' },

  // skills
  skillsTitle: { pt: 'O que eu sei fazer bem', en: 'What I do well' },
  skillsLead: { pt: 'Cada linha leva ao projeto onde isso está rodando de verdade.', en: "Each line leads to the project where it's actually running." },

  // projetos
  projectsEyebrow: { pt: '/projetos', en: '/projects' },
  projectsTitle: { pt: 'Projetos que estão no ar e no GitHub', en: 'Projects live in production and on GitHub' },
  viewCode: { pt: 'Ver código ↗', en: 'View code ↗' },
  running: { pt: 'rodando', en: 'running' },
  queued: { pt: 'na fila', en: 'queued' },

  // números
  statsEyebrow: { pt: '/carga', en: '/load' },
  statsTitle: { pt: 'O Novo SDC, testado antes da crise', en: 'The New SDC, tested before the crisis' },

  // frase
  statementLabel: { pt: 'Princípio da Hardness IA', en: 'Hardness IA principle' },
  statement: {
    pt: 'O banco decide, o modelo redige. Cada alerta aponta o laudo, a página e quem revisou.',
    en: 'The database decides, the model writes. Every alert cites the report, the page and who reviewed it.',
  },
  statementSrc: { pt: 'O princípio por trás da', en: 'The principle behind' },

  // experiência
  xpEyebrow: { pt: '/experiencia', en: '/experience' },
  xpTitle: { pt: 'Experiência, da infraestrutura à arquitetura de software', en: 'Experience, from infrastructure to software architecture' },
  workPhoto: { pt: 'foto do trabalho', en: 'work photo' },
  photo: { pt: 'foto', en: 'photo' },

  // depoimentos
  quotesEyebrow: { pt: '/depoimentos', en: '/testimonials' },
  quotesTitle: { pt: 'O que diz quem trabalhou comigo', en: "What people I've worked with say" },
  quotesLeadBefore: { pt: 'Recomendações publicadas no meu', en: 'Recommendations published on my' },

  // certificados
  certsEyebrow: { pt: '/certificados', en: '/certificates' },
  certsTitle: { pt: 'Certificados que você pode conferir', en: 'Certificates you can verify' },
  certsLead: { pt: 'Os que têm link abrem a validação direto no site de quem emitiu.', en: "The ones with a link open the verification right on the issuer's website." },
  certsFilter: { pt: 'Filtrar certificados', en: 'Filter certificates' },
  all: { pt: 'Todos', en: 'All' },
  allFem: { pt: 'Todas', en: 'All' },
  type: { pt: 'Tipo', en: 'Type' },
  role: { pt: 'Papel', en: 'Role' },
  semester: { pt: 'Semestre', en: 'Semester' },
  completed: { pt: 'Concluído', en: 'Completed' },
  issued: { pt: 'Emitido', en: 'Issued' },
  validity: { pt: 'Validade', en: 'Validity' },
  credential: { pt: 'Credencial', en: 'Credential' },
  award: { pt: 'Prêmio', en: 'Award' },
  verifiable: { pt: 'Verificável', en: 'Verifiable' },
  noPublicLink: { pt: 'Sem link público', en: 'No public link' },
  verify: { pt: 'Validar', en: 'Verify' },
  viewCertificate: { pt: 'Ver certificado', en: 'View certificate' },

  // fotos
  photosEyebrow: { pt: '/fotos', en: '/photos' },
  photosTitle: { pt: 'Por trás do código', en: 'Behind the code' },
  photosLead: { pt: 'Defesa Civil, sistemas que construí, as equipes por onde passei e o hardware.', en: "Civil Defense, systems I've built, the teams I've been part of, and the hardware." },
  photosFilter: { pt: 'Filtrar fotos', en: 'Filter photos' },
  enlarge: { pt: 'Ampliar', en: 'Enlarge' },

  // visualizador
  lightboxLabel: { pt: 'Foto ampliada', en: 'Enlarged photo' },
  prevPhoto: { pt: 'Foto anterior', en: 'Previous photo' },
  nextPhoto: { pt: 'Próxima foto', en: 'Next photo' },
  close: { pt: 'Fechar', en: 'Close' },

  // contato
  contactTitle: { pt: 'Tem um sistema que não pode cair?', en: "Have a system that can't go down?" },
  trademarks: { pt: 'Nomes e logos de produtos são marcas de seus donos.', en: 'Product names and logos are trademarks of their respective owners.' },
} satisfies Record<string, Txt>;
