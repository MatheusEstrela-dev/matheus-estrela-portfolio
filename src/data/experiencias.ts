import type { Text, Txt } from '../i18n/lang';

/*
 * EXPERIÊNCIAS: da mais recente para a mais antiga, em português e inglês.
 * - "fotos": [] mostra espaços reservados; apague a chave "fotos" para um trabalho sem faixa de fotos.
 * - Um item { texto, todo: true } é um lembrete seu (aparece em itálico).
 */
export type FotoTrabalho = { src: string; alt: Txt; pos?: string };
export type Experiencia = {
  empresa: string;
  periodo: Txt;
  cargo: Txt;
  fotos?: FotoTrabalho[];
  itens: Array<Txt | { texto: Txt; todo: true }>;
  tags?: Text[];
};

export const EXPERIENCIAS: Experiencia[] = [
  {
    empresa: 'CEDEC-MG',
    periodo: { pt: 'ago. 2025 – hoje', en: 'Aug 2025 – present' },
    cargo: { pt: 'Dev Full Stack · Arquiteto do novo SDC', en: 'Full Stack Developer · Architect of the new SDC' },
    fotos: [
      { src: '/fotos/cindec-premiacao.webp', pos: '50% 46%', alt: {
        pt: 'Equipe premiada no Centro de Inteligência em Defesa Civil, cada um com o troféu CINDEC',
        en: 'Award-winning team at the Civil Defense Intelligence Center, each holding the CINDEC trophy' } },
      { src: '/fotos/cedec-palestra.webp', pos: '88% 50%', alt: {
        pt: 'Matheus apresentando a palestra O Ecossistema em Camadas',
        en: 'Matheus giving the talk The Layered Ecosystem' } },
      { src: '/fotos/cedec-notebook.webp', pos: '62% 60%', alt: {
        pt: 'Matheus programando no notebook com o colete da Defesa Civil',
        en: 'Matheus coding on a laptop wearing the Civil Defense vest' } },
    ],
    itens: [
      { pt: 'Recebi o troféu CINDEC em reconhecimento à contribuição para o fortalecimento da gestão de riscos e da proteção da sociedade mineira.',
        en: 'Received the CINDEC trophy in recognition of my contribution to stronger risk management and the protection of the people of Minas Gerais.' },
      { pt: 'Arquitetei e desenvolvo o novo SDC, o sistema da Defesa Civil de Minas Gerais, em Laravel 12, Vue 3 e Inertia, rodando em Octane com Swoole.',
        en: 'Architected, and keep developing, the new SDC, the Minas Gerais Civil Defense system, built with Laravel 12, Vue 3 and Inertia on Octane with Swoole.' },
      { pt: 'Construí a API de fluxo do novo SDC, documentada com Swagger e consumida pelas interfaces do sistema.',
        en: "Built the new SDC's workflow API, documented with Swagger and consumed by the system's interfaces." },
      { pt: 'Testei o sistema com Locust até 5.000 usuários simultâneos e transformei os resultados em 13 melhorias priorizadas.',
        en: 'Load-tested the system with Locust up to 5,000 concurrent users and turned the results into 13 prioritized improvements.' },
      { pt: 'Construí painéis em Power BI integrados a Python para apoiar tomadas de decisão críticas na Defesa Civil.',
        en: 'Built Power BI dashboards integrated with Python to support critical decision-making at the Civil Defense.' },
      { pt: 'Refatorei código legado com princípios SOLID e um MVC mais limpo.',
        en: 'Refactored legacy code with SOLID principles and a cleaner MVC.' },
      { pt: 'Automatizei processos manuais e escrevi a documentação técnica de manutenção e onboarding.',
        en: 'Automated manual processes and wrote the technical documentation for maintenance and onboarding.' },
      { pt: 'Montei o CI/CD com Jenkins e Docker até o Azure App Service.',
        en: 'Built the CI/CD pipeline with Jenkins and Docker, all the way to Azure App Service.' },
    ],
    tags: ['Laravel', 'Vue', 'Swagger', 'PostgreSQL', 'Redis', 'Azure', 'Jenkins', 'Python', 'Power BI'],
  },
  {
    empresa: 'Cognito',
    periodo: { pt: 'jan. 2024 – hoje', en: 'Jan 2024 – present' },
    cargo: { pt: 'Fundador', en: 'Founder' },
    fotos: [
      { src: '/fotos/puc-equipe.webp', pos: '50% 52%', alt: {
        pt: 'Matheus com a turma da PUC Minas, entre eles Arthur Isidorio e Yuji Ohashi, cofundadores da Cognito; um colega participa por chamada de vídeo',
        en: 'Matheus with his PUC Minas classmates, including Arthur Isidorio and Yuji Ohashi, Cognito co-founders; one friend joins by video call' } },
    ],
    itens: [
      { pt: 'Fundei a Cognito, que tem como cofundadores Arthur Isidorio e Yuji Ohashi, colegas da PUC Minas.',
        en: 'Founded Cognito, with PUC Minas classmates Arthur Isidorio and Yuji Ohashi as co-founders.' },
      { pt: 'Criei uma comunidade no Discord que ensina tecnologia para quem está começando.',
        en: 'Created a Discord community that teaches technology to beginners.' },
      { pt: 'Desenvolvi o site cognitocareers.com em PHP e HTML.',
        en: 'Built the cognitocareers.com website in PHP and HTML.' },
    ],
    tags: ['PHP', 'HTML', { pt: 'Comunidade', en: 'Community' }],
  },
  {
    empresa: 'Banco Mercantil',
    periodo: { pt: 'jul. 2023 – abr. 2025', en: 'Jul 2023 – Apr 2025' },
    cargo: { pt: 'Analista de Sistemas', en: 'Systems Analyst' },
    fotos: [
      { src: '/fotos/mercantil-equipe.webp', pos: '50% 46%', alt: {
        pt: 'Matheus com a equipe no escritório do Banco Mercantil',
        en: 'Matheus with the team at the Banco Mercantil office' } },
      { src: '/fotos/mercantil-retrato.webp', pos: '50% 30%', alt: {
        pt: 'Matheus em frente a uma fachada de vidro',
        en: 'Matheus in front of a glass facade' } },
    ],
    itens: [
      { pt: 'Fiz a ponte entre as áreas de negócio e os sistemas ERP e EDR, atendendo analistas, gerentes e coordenadores.',
        en: 'Bridged the business areas and the ERP and EDR systems, supporting analysts, managers and coordinators.' },
      { pt: 'Fiz o levantamento de regras de negócio, desenvolvi o código das soluções e modelei os bancos de dados.',
        en: 'Gathered business rules, wrote the code for the solutions hands-on and designed the database models.' },
      { pt: 'Desenvolvi painéis em Power BI voltados ao negócio para as áreas que eu atendia.',
        en: 'Built business-focused Power BI dashboards for the areas I supported.' },
      { pt: 'Conduzi o onboarding e o treinamento inicial de novas equipes nos sistemas internos.',
        en: 'Led onboarding and initial training of new teams on internal systems.' },
      { pt: 'Administrei identidades e dispositivos com Active Directory e MDM em Windows, macOS e Linux.',
        en: 'Managed identities and devices with Active Directory and MDM across Windows, macOS and Linux.' },
      { pt: 'Cuidei da camada de rede de que os sistemas dependem: VPN, DNS, DHCP, proxy e clusters internos e externos.',
        en: 'Looked after the network layer the systems depend on: VPN, DNS, DHCP, proxy, and internal and external clusters.' },
    ],
    tags: ['ERP', { pt: 'Negócio', en: 'Business' }, 'Power BI', 'Onboarding', 'Active Directory'],
  },
  {
    empresa: 'Coca-Cola FEMSA',
    periodo: { pt: 'mar. 2022 – abr. 2023', en: 'Mar 2022 – Apr 2023' },
    cargo: { pt: 'Técnico de Informática Industrial', en: 'Industrial IT Technician' },
    fotos: [
      { src: '/fotos/cocacola-placa-clp.webp', pos: '52% 58%', alt: {
        pt: 'Projeto da placa de desenvolvimento para CLP no EasyEDA, com o microcontrolador STM32F103',
        en: 'PLC development board design in EasyEDA, with the STM32F103 microcontroller' } },
      { src: '/fotos/cocacola-selfie.webp', pos: '50% 40%', alt: {
        pt: 'Matheus com a jaqueta da Coca-Cola FEMSA',
        en: 'Matheus wearing the Coca-Cola FEMSA jacket' } },
    ],
    itens: [
      { pt: 'Diagnostiquei falhas de software e hardware em CLPs e ilhas eletrônicas da planta de Itabirito.',
        en: 'Diagnosed software and hardware failures in PLCs and electronic islands at the Itabirito plant.' },
      { pt: 'Gerei os relatórios preventivos (MASP) em Power BI para a engenharia e a manutenção.',
        en: 'Produced the preventive reports (MASP) in Power BI for engineering and maintenance.' },
      { pt: 'Melhorei uma placa de desenvolvimento para CLP.',
        en: 'Improved a PLC development board.' },
    ],
    tags: [{ pt: 'CLP', en: 'PLC' }, 'Power BI', 'SAP', 'Scrum'],
  },
  {
    empresa: 'AeC',
    periodo: { pt: 'abr. 2018 – jan. 2020', en: 'Apr 2018 – Jan 2020' },
    cargo: { pt: 'Técnico de Computador', en: 'Computer Technician' },
    fotos: [
      { src: '/fotos/aec-selfie.webp', pos: '50% 42%', alt: {
        pt: 'Matheus no escritório da AeC, com o cordão do crachá',
        en: 'Matheus at the AeC office, wearing his badge lanyard' } },
    ],
    itens: [
      { pt: 'Apoiei os analistas na implantação de testes e bancos SQL.',
        en: 'Supported analysts in setting up tests and SQL databases.' },
      { pt: 'Mantive a infraestrutura de rede e o hardware da operação.',
        en: "Maintained the operation's network infrastructure and hardware." },
    ],
    tags: ['MySQL', { pt: 'Redes', en: 'Networking' }],
  },
];
