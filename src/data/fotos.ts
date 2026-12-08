import type { Txt } from '../i18n/lang';

/*
 * FOTOS da galeria: coloque os arquivos em public/fotos/ e liste aqui.
 * - "cat" é a categoria do filtro (a versão em português é a chave).
 * - "cor" é a cor que aparece enquanto a foto carrega (a média da foto fica bonita).
 * - "ratio" (ex.: "3 / 5") e "pos" (ex.: "50% 45%") são opcionais.
 * - Deixe "src" vazio para um espaço reservado.
 */
export type Foto = { src: string; cat: Txt; legenda?: Txt; alt: Txt; cor?: string; ratio?: string; pos?: string };

const CAT = {
  defesa: { pt: 'Defesa Civil', en: 'Civil Defense' },
  sistemas: { pt: 'Sistemas', en: 'Systems' },
  puc: { pt: 'Equipe PUC', en: 'PUC Team' },
  mercantil: { pt: 'Banco Mercantil', en: 'Banco Mercantil' },
  coca: { pt: 'Coca-Cola', en: 'Coca-Cola' },
  hardware: { pt: 'Hardware', en: 'Hardware' },
  aec: { pt: 'AeC', en: 'AeC' },
} satisfies Record<string, Txt>;

export const FOTOS: Foto[] = [
  { src: '/fotos/cedec-palestra.webp', cor: '#3a352f', cat: CAT.defesa,
    legenda: { pt: 'Palestra: O Ecossistema em Camadas', en: 'Talk: The Layered Ecosystem' },
    alt: { pt: 'Matheus apresentando a palestra O Ecossistema em Camadas, sobre Domain-Driven Design, System Design e Atomic Design',
           en: 'Matheus giving the talk The Layered Ecosystem, about Domain-Driven Design, System Design and Atomic Design' } },
  { src: '/fotos/sistema-dover.webp', cor: '#09111e', cat: CAT.sistemas,
    legenda: { pt: 'Dover · catálogo de produtos', en: 'Dover · product catalog' },
    alt: { pt: 'Tela do Dover: catálogo de produtos com estoque, filtros e ações', en: 'Dover screen: product catalog with stock, filters and actions' } },
  { src: '/fotos/puc-equipe.webp', cor: '#433e3a', cat: CAT.puc,
    legenda: { pt: 'Minha equipe da PUC Minas', en: 'My team at PUC Minas' },
    alt: { pt: 'Matheus com a equipe da PUC Minas, um colega participando por chamada de vídeo', en: 'Matheus with his PUC Minas team, one colleague joining by video call' } },
  { src: '/fotos/cindec-premiacao.webp', cor: '#3d3b3a', cat: CAT.defesa,
    legenda: { pt: 'Premiação no CINDEC', en: 'Award at CINDEC' },
    alt: { pt: 'Equipe premiada no Centro de Inteligência em Defesa Civil, cada um com o troféu CINDEC', en: 'Award-winning team at the Civil Defense Intelligence Center, each holding the CINDEC trophy' } },
  { src: '/fotos/sistema-terminal.webp', cor: '#0a0a0d', cat: CAT.sistemas,
    legenda: { pt: 'Menu de terminal: Docker, banco e FastAPI', en: 'Terminal menu: Docker, database and FastAPI' },
    alt: { pt: 'Menu de terminal criado por Matheus para subir Docker, banco de dados e servidor FastAPI', en: 'Terminal menu Matheus built to start Docker, the database and a FastAPI server' } },
  { src: '/fotos/mercantil-retrato.webp', cor: '#424d58', cat: CAT.mercantil,
    legenda: { pt: 'Banco Mercantil', en: 'Banco Mercantil' },
    alt: { pt: 'Matheus em frente a uma fachada de vidro', en: 'Matheus in front of a glass facade' } },
  { src: '/fotos/cedec-notebook.webp', cor: '#49433e', cat: CAT.defesa,
    legenda: { pt: 'Programando na Defesa Civil', en: 'Coding at Civil Defense' },
    alt: { pt: 'Matheus programando no notebook com o colete da Defesa Civil, em uma sala de reunião', en: 'Matheus coding on a laptop wearing the Civil Defense vest, in a meeting room' } },
  { src: '/fotos/sistema-graphql.webp', cor: '#11161e', cat: CAT.sistemas,
    legenda: { pt: 'Dover · API GraphQL com Strawberry', en: 'Dover · GraphQL API with Strawberry' },
    alt: { pt: 'Consulta GraphQL de pedidos da API do Dover no Strawberry GraphiQL', en: 'GraphQL orders query on the Dover API in Strawberry GraphiQL' } },
  { src: '/fotos/cocacola-placa-clp.webp', cor: '#4e3d3d', cat: CAT.coca,
    legenda: { pt: 'Placa de desenvolvimento para CLP', en: 'PLC development board' },
    alt: { pt: 'Projeto da placa de desenvolvimento para CLP no EasyEDA, com o microcontrolador STM32F103', en: 'PLC development board design in EasyEDA, with the STM32F103 microcontroller' } },
  { src: '/fotos/cocacola-selfie.webp', cor: '#603038', cat: CAT.coca,
    legenda: { pt: 'Coca-Cola FEMSA, Itabirito', en: 'Coca-Cola FEMSA, Itabirito' },
    alt: { pt: 'Matheus com a jaqueta da Coca-Cola FEMSA', en: 'Matheus wearing the Coca-Cola FEMSA jacket' } },
  { src: '/fotos/mercantil-equipe.webp', cor: '#3d3830', cat: CAT.mercantil,
    legenda: { pt: 'Equipe no Banco Mercantil', en: 'Team at Banco Mercantil' },
    alt: { pt: 'Matheus com a equipe no escritório do Banco Mercantil', en: 'Matheus with the team at the Banco Mercantil office' } },
  { src: '/fotos/cindec-rack.webp', cor: '#343534', cat: CAT.defesa, ratio: '3 / 5',
    legenda: { pt: 'Soberano · supercomputador com a UFMG', en: 'Soberano · supercomputer with UFMG' },
    alt: { pt: 'Racks do Soberano, o supercomputador feito em parceria com a UFMG', en: 'Racks of Soberano, the supercomputer built in partnership with UFMG' } },
  { src: '/fotos/cedec-workshop.webp', cor: '#47311a', cat: CAT.defesa,
    legenda: { pt: 'Oficina com a Defesa Civil', en: 'Workshop with Civil Defense' },
    alt: { pt: 'Oficina com a equipe da Defesa Civil e convidados ao redor da mesa', en: 'Workshop with the Civil Defense team and guests around the table' } },
  { src: '/fotos/hardware-pasta-termica.webp', cor: '#303234', cat: CAT.hardware, ratio: '3 / 5', pos: '50% 45%',
    legenda: { pt: 'Montagem: pasta térmica no Ryzen', en: 'Build: thermal paste on a Ryzen' },
    alt: { pt: 'Aplicando pasta térmica num processador AMD Ryzen, sobre uma placa-mãe Gigabyte', en: 'Applying thermal paste to an AMD Ryzen processor on a Gigabyte motherboard' } },
  { src: '/fotos/setup.webp', cor: '#363439', cat: CAT.hardware,
    legenda: { pt: 'Setup de casa', en: 'Home setup' },
    alt: { pt: 'Matheus no setup de casa, com o computador e um quadro de peças de hardware', en: 'Matheus at his home setup, with the computer and a frame of hardware parts' } },
  { src: '/fotos/cindec-cerimonia.webp', cor: '#3b3732', cat: CAT.defesa,
    legenda: { pt: 'Cerimônia de premiação no CINDEC', en: 'CINDEC award ceremony' },
    alt: { pt: 'Cumprimentos durante a cerimônia de premiação do CINDEC', en: 'Handshakes during the CINDEC award ceremony' } },
  { src: '/fotos/aec-selfie.webp', cor: '#514b49', cat: CAT.aec,
    legenda: { pt: 'AeC · técnico de computador', en: 'AeC · computer technician' },
    alt: { pt: 'Matheus no escritório da AeC, com o cordão do crachá', en: 'Matheus at the AeC office, wearing his badge lanyard' } },
];
