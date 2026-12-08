import type { Text } from '../i18n/lang';

/*
 * DEPOIMENTOS: as recomendações do LinkedIn, no texto de quem escreveu (não são traduzidas:
 * são as palavras da pessoa). A ordem aqui é a ordem no site. "lang" é o idioma do texto;
 * "destaque: true" faria o card ocupar a linha inteira (hoje todos têm o mesmo tamanho).
 * Cargo e contexto aparecem traduzidos.
 *
 * Foto e perfil (opcionais), para cada pessoa:
 * - "foto": a foto quadrada em public/fotos/depoimentos/ (as atuais vieram do LinkedIn de cada um,
 *   100x100, em dez/2026). Sem foto, aparecem as iniciais. Se alguém trocar a foto no LinkedIn,
 *   é só substituir o arquivo: não dá para apontar direto para a foto de lá, os links expiram.
 * - "linkedin": o endereço do perfil; o nome da pessoa vira link para ele.
 */
export type Depoimento = {
  nome: string;
  cargo: Text;
  contexto: Text;
  texto: string[];
  lang: 'pt' | 'en';
  destaque?: boolean;
  foto?: string;
  linkedin?: string;
};

export const DEPOIMENTOS: Depoimento[] = [
  { nome: 'Arthur Isidorio', lang: 'en',
    foto: '/fotos/depoimentos/arthur-isidorio.webp', linkedin: 'https://www.linkedin.com/in/arthur-isidorio-6225aa295',
    cargo: { pt: 'Engenheiro de Dados · Data Analyst & IA', en: 'Data Engineer · Data Analyst & AI' },
    contexto: { pt: 'Estudou com Matheus na PUC Minas', en: 'Studied with Matheus at PUC Minas' },
    texto: ['I had the opportunity to study with Matheus at PUC Minas for two years, working together on several college projects. He was an excellent leader, always making sure the requirements were clear, providing guidance, and helping the team stay focused and organized.',
            'Working with him taught me a lot about software architecture and Artificial Intelligence, and I truly appreciated his ability to share his knowledge and support the team throughout each project.',
            'Matheus is a great professional, dedicated, collaborative, and always willing to learn and help others. I highly recommend him and believe he will be a valuable addition to any team.'] },
  { nome: 'Felipe Carneiro', lang: 'en',
    foto: '/fotos/depoimentos/felipe-carneiro.webp', linkedin: 'https://www.linkedin.com/in/felipesan08',
    cargo: { pt: 'Desenvolvedor Back-End · PHP · Laravel', en: 'Back-End Developer · PHP · Laravel' },
    contexto: { pt: 'Trabalhou na mesma equipe que Matheus na Defesa Civil de MG', en: 'Worked on the same team as Matheus at the Minas Gerais Civil Defense' },
    texto: ['Matheus is a developer who thinks beyond the code. He doesn\'t simply focus on making things work, but on understanding why they work and how they can work better.',
            'His ability to look at the bigger picture, question technical decisions, and consider the long-term implications of a solution is what makes him stand out as a software developer. He understands that good software engineering is not just about delivering features, but also about building maintainable, scalable, and reliable solutions.',
            'His technical mindset, critical thinking, and commitment to continuous improvement make him a valuable addition to any engineering team. I would highly recommend Matheus to any organization looking for a developer who genuinely cares about the quality and impact of his work.'] },
  { nome: 'Lucas Carvalho', lang: 'pt',
    foto: '/fotos/depoimentos/lucas-carvalho.webp', linkedin: 'https://www.linkedin.com/in/lucas-carvalho-b9b687256',
    cargo: { pt: 'Desenvolvedor Full Stack', en: 'Full Stack Developer' },
    contexto: { pt: 'Estagiário de Matheus na Defesa Civil de MG', en: "Matheus's intern at the Minas Gerais Civil Defense" },
    texto: ['Matheus e um excelente profissional e todos os aspectos liderança,pro atividade e requisitos técnicos e velocidade de entrega, atuei com ele na liderança da equipe na renovação do sistema legado da defesa civil.'] },
  { nome: 'Bill Clinton Lopes', lang: 'pt',
    foto: '/fotos/depoimentos/bill-clinton-lopes.webp', linkedin: 'https://www.linkedin.com/in/bill-clinton-lopes-433866195',
    cargo: { pt: 'Analista de T&D · Banco Mercantil', en: 'Training & Development Analyst · Banco Mercantil' },
    contexto: { pt: 'Mesma equipe no Banco Mercantil', en: 'Same team at Banco Mercantil' },
    texto: ['Trabalhamos em alguns projetos juntos, Matheus é um profissional de altíssima performance, sempre com olhar analítico e focado em soluções, resolutivo e planejador.', 'Sempre foi destaque nos projetos que participamos juntos.'] },
  { nome: 'Priscila França', lang: 'en',
    foto: '/fotos/depoimentos/priscila-franca.webp', linkedin: 'https://www.linkedin.com/in/prifranca',
    cargo: { pt: 'DHO · Gestão de projetos · Lean Six Sigma', en: 'People Development · Project Management · Lean Six Sigma' },
    contexto: { pt: 'Mesma equipe no Banco Mercantil', en: 'Same team at Banco Mercantil' },
    texto: ['I had the opportunity to work with Matheus Estrela at Banco Mercantil, and it was a very positive experience. Matheus consistently stood out for his willingness to help, collaborative mindset, and, above all, his impressive technical expertise.',
            'He is an extremely supportive and committed professional who demonstrates confidence and mastery in everything he does. Beyond his technical skills, his ability to share knowledge and contribute to the team truly makes a difference in the workplace.',
            'I highly recommend Matheus and am confident that his expertise, dedication, and professionalism will be valuable assets to any team or project he is part of.'] },
  { nome: 'Aline Pinho', lang: 'pt',
    foto: '/fotos/depoimentos/aline-pinho.webp', linkedin: 'https://www.linkedin.com/in/aline-pinho-0166a2217',
    cargo: { pt: 'Desenvolvimento e Performance · Onboarding', en: 'Development & Performance · Onboarding' },
    contexto: { pt: 'Mesma equipe de Matheus', en: 'Same team as Matheus' },
    texto: ['Matheus e eu trabalhamos no mesmo projeto, sempre atento aos detalhes, pró ativo e muito disposto a contribuir. Sua visão analítica e estratégica faziam toda a diferença nas entregas do dia a dia.'] },
];
