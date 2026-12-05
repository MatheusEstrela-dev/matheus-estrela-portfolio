/*
 * EXPERIÊNCIAS: da mais recente para a mais antiga.
 * - "fotos": [] mostra espaços reservados; apague a chave "fotos" para um trabalho sem faixa de fotos.
 * - Um item { texto, todo: true } é um lembrete seu (aparece em itálico).
 */
export type FotoTrabalho = { src: string; alt: string; pos?: string };
export type Experiencia = {
  empresa: string;
  periodo: string;
  cargo: string;
  fotos?: FotoTrabalho[];
  itens: Array<string | { texto: string; todo: true }>;
  tags?: string[];
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    empresa: 'CEDEC-MG', periodo: 'ago. 2025 – hoje', cargo: 'Dev Full Stack · Arquiteto do novo SDC',
    fotos: [
      { src: 'fotos/cindec-premiacao.webp', alt: 'Equipe premiada no Centro de Inteligência em Defesa Civil, cada um com o troféu CINDEC', pos: '50% 46%' },
      { src: 'fotos/cedec-palestra.webp', alt: 'Matheus apresentando a palestra O Ecossistema em Camadas', pos: '88% 50%' },
      { src: 'fotos/cedec-notebook.webp', alt: 'Matheus programando no notebook com o colete da Defesa Civil', pos: '62% 60%' },
    ],
    itens: [
      'Recebi o troféu CINDEC em reconhecimento à contribuição para o fortalecimento da gestão de riscos e da proteção da sociedade mineira.',
      'Arquitetei e desenvolvo o novo SDC, o sistema da Defesa Civil de Minas Gerais, em Laravel 12, Vue 3 e Inertia, rodando em Octane com Swoole.',
      'Testei o sistema com Locust até 5.000 usuários simultâneos e transformei os resultados em 13 melhorias priorizadas.',
      'Refatorei código legado com princípios SOLID e um MVC mais limpo.',
      'Automatizei processos manuais e escrevi a documentação técnica de manutenção e onboarding.',
      'Montei o CI/CD com Jenkins e Docker até o Azure App Service.',
    ],
    tags: ['Laravel', 'Vue', 'PostgreSQL', 'Redis', 'Azure', 'Jenkins'],
  },
  {
    empresa: 'Cognito', periodo: 'jan. 2024 – hoje', cargo: 'Fundador', fotos: [],
    itens: [
      'Criei uma comunidade no Discord que ensina tecnologia para quem está começando.',
      'Desenvolvi o site cognitocareers.com em PHP e HTML.',
    ],
    tags: ['PHP', 'HTML', 'Comunidade'],
  },
  {
    empresa: 'Banco Mercantil', periodo: 'jul. 2023 – abr. 2025', cargo: 'Analista de Sistemas',
    fotos: [
      { src: 'fotos/mercantil-equipe.webp', alt: 'Matheus com a equipe no escritório do Banco Mercantil', pos: '50% 46%' },
      { src: 'fotos/mercantil-retrato.webp', alt: 'Matheus em frente a uma fachada de vidro', pos: '50% 30%' },
    ],
    itens: [
      'Fiz a ponte entre as áreas de negócio e os sistemas ERP e EDR, atendendo analistas, gerentes e coordenadores.',
      'Conduzi o onboarding e o treinamento inicial de novas equipes nos sistemas internos.',
      'Administrei identidades e dispositivos com Active Directory e MDM em Windows, macOS e Linux.',
      'Cuidei da camada de rede de que os sistemas dependem: VPN, DNS, DHCP, proxy e clusters internos e externos.',
    ],
    tags: ['ERP', 'Negócio', 'Onboarding', 'Active Directory'],
  },
  {
    empresa: 'Coca-Cola FEMSA', periodo: 'mar. 2022 – abr. 2023', cargo: 'Técnico de Informática Industrial',
    fotos: [
      { src: 'fotos/cocacola-placa-clp.webp', alt: 'Projeto da placa de desenvolvimento para CLP no EasyEDA, com o microcontrolador STM32F103', pos: '52% 58%' },
      { src: 'fotos/cocacola-selfie.webp', alt: 'Matheus com a jaqueta da Coca-Cola FEMSA', pos: '50% 40%' },
    ],
    itens: [
      'Diagnostiquei falhas de software e hardware em CLPs e ilhas eletrônicas da planta de Itabirito.',
      'Gerei os relatórios preventivos (MASP) em Power BI para a engenharia e a manutenção.',
      'Melhorei uma placa de desenvolvimento para CLP.',
    ],
    tags: ['CLP', 'Power BI', 'SAP', 'Scrum'],
  },
  {
    empresa: 'AeC', periodo: 'abr. 2018 – jan. 2020', cargo: 'Técnico de Computador',
    fotos: [{ src: 'fotos/aec-selfie.webp', alt: 'Matheus no escritório da AeC, com o cordão do crachá', pos: '50% 42%' }],
    itens: [
      'Apoiei os analistas na implantação de testes e bancos SQL.',
      'Mantive a infraestrutura de rede e o hardware da operação.',
    ],
    tags: ['MySQL', 'Redes'],
  },
];
