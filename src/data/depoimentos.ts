/* DEPOIMENTOS: as recomendações do LinkedIn, no texto de quem escreveu. "destaque: true" ocupa a linha inteira. */
export type Depoimento = { nome: string; cargo: string; contexto: string; texto: string[]; lang?: string; destaque?: boolean };

export const DEPOIMENTOS: Depoimento[] = [
  { nome: 'Arthur Isidorio', cargo: 'Engenheiro de Dados · Data Analyst & IA', contexto: 'Estudou com Matheus na PUC Minas', lang: 'en', destaque: true,
    texto: ['I had the opportunity to study with Matheus at PUC Minas for two years, working together on several college projects. He was an excellent leader, always making sure the requirements were clear, providing guidance, and helping the team stay focused and organized.',
            'Working with him taught me a lot about software architecture and Artificial Intelligence, and I truly appreciated his ability to share his knowledge and support the team throughout each project.',
            'Matheus is a great professional, dedicated, collaborative, and always willing to learn and help others. I highly recommend him and believe he will be a valuable addition to any team.'] },
  { nome: 'Lucas Carvalho', cargo: 'Desenvolvedor Full Stack', contexto: 'Trabalhou com Matheus na Defesa Civil de MG',
    texto: ['Matheus e um excelente profissional e todos os aspectos liderança,pro atividade e requisitos técnicos e velocidade de entrega, atuei com ele na liderança da equipe na renovação do sistema legado da defesa civil.'] },
  { nome: 'Bill Clinton Lopes', cargo: 'Analista de T&D · Banco Mercantil', contexto: 'Mesma equipe no Banco Mercantil',
    texto: ['Trabalhamos em alguns projetos juntos, Matheus é um profissional de altíssima performance, sempre com olhar analítico e focado em soluções, resolutivo e planejador.', 'Sempre foi destaque nos projetos que participamos juntos.'] },
  { nome: 'Priscila França', cargo: 'DHO · Gestão de projetos · Lean Six Sigma', contexto: 'Mesma equipe no Banco Mercantil', lang: 'en',
    texto: ['I had the opportunity to work with Matheus Estrela at Banco Mercantil, and it was a very positive experience. Matheus consistently stood out for his willingness to help, collaborative mindset, and, above all, his impressive technical expertise.',
            'He is an extremely supportive and committed professional who demonstrates confidence and mastery in everything he does. Beyond his technical skills, his ability to share knowledge and contribute to the team truly makes a difference in the workplace.',
            'I highly recommend Matheus and am confident that his expertise, dedication, and professionalism will be valuable assets to any team or project he is part of.'] },
  { nome: 'Aline Pinho', cargo: 'Desenvolvimento e Performance · Onboarding', contexto: 'Mesma equipe de Matheus',
    texto: ['Matheus e eu trabalhamos no mesmo projeto, sempre atento aos detalhes, pró ativo e muito disposto a contribuir. Sua visão analítica e estratégica faziam toda a diferença nas entregas do dia a dia.'] },
];
