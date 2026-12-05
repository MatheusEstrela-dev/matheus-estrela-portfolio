/*
 * FOTOS da galeria: coloque os arquivos em public/fotos/ e liste aqui.
 * - "cor" é a cor que aparece enquanto a foto carrega (a média da foto fica bonita).
 * - "ratio" (ex.: "3 / 5") e "pos" (ex.: "50% 45%") são opcionais.
 * - Deixe "src" vazio para um espaço reservado.
 */
export type Foto = { src: string; cat: string; legenda?: string; alt: string; cor?: string; ratio?: string; pos?: string };

export const FOTOS: Foto[] = [
  { src: 'fotos/cedec-palestra.webp', cor: '#3a352f', cat: 'Defesa Civil', legenda: 'Palestra: O Ecossistema em Camadas', alt: 'Matheus apresentando a palestra O Ecossistema em Camadas, sobre Domain-Driven Design, System Design e Atomic Design' },
  { src: 'fotos/sistema-dover.webp', cor: '#09111e', cat: 'Sistemas', legenda: 'Dover · catálogo de produtos', alt: 'Tela do Dover: catálogo de produtos com estoque, filtros e ações' },
  { src: 'fotos/puc-equipe.webp', cor: '#433e3a', cat: 'Equipe PUC', legenda: 'Minha equipe da PUC Minas', alt: 'Matheus com a equipe da PUC Minas, um colega participando por chamada de vídeo' },
  { src: 'fotos/cindec-premiacao.webp', cor: '#3d3b3a', cat: 'Defesa Civil', legenda: 'Premiação no CINDEC', alt: 'Equipe premiada no Centro de Inteligência em Defesa Civil, cada um com o troféu CINDEC' },
  { src: 'fotos/sistema-terminal.webp', cor: '#0a0a0d', cat: 'Sistemas', legenda: 'Menu de terminal: Docker, banco e FastAPI', alt: 'Menu de terminal criado por Matheus para subir Docker, banco de dados e servidor FastAPI' },
  { src: 'fotos/mercantil-retrato.webp', cor: '#424d58', cat: 'Banco Mercantil', legenda: 'Banco Mercantil', alt: 'Matheus em frente a uma fachada de vidro' },
  { src: 'fotos/cedec-notebook.webp', cor: '#49433e', cat: 'Defesa Civil', legenda: 'Programando na Defesa Civil', alt: 'Matheus programando no notebook com o colete da Defesa Civil, em uma sala de reunião' },
  { src: 'fotos/sistema-graphql.webp', cor: '#11161e', cat: 'Sistemas', legenda: 'API GraphQL com Strawberry', alt: 'Consulta GraphQL de pedidos no Strawberry GraphiQL' },
  { src: 'fotos/cocacola-placa-clp.webp', cor: '#4e3d3d', cat: 'Coca-Cola', legenda: 'Placa de desenvolvimento para CLP', alt: 'Projeto da placa de desenvolvimento para CLP no EasyEDA, com o microcontrolador STM32F103' },
  { src: 'fotos/cocacola-selfie.webp', cor: '#603038', cat: 'Coca-Cola', legenda: 'Coca-Cola FEMSA, Itabirito', alt: 'Matheus com a jaqueta da Coca-Cola FEMSA' },
  { src: 'fotos/mercantil-equipe.webp', cor: '#3d3830', cat: 'Banco Mercantil', legenda: 'Equipe no Banco Mercantil', alt: 'Matheus com a equipe no escritório do Banco Mercantil' },
  { src: 'fotos/cindec-rack.webp', cor: '#343534', cat: 'Defesa Civil', legenda: 'Soberano · supercomputador com a UFMG', alt: 'Racks do Soberano, o supercomputador feito em parceria com a UFMG', ratio: '3 / 5' },
  { src: 'fotos/cedec-workshop.webp', cor: '#47311a', cat: 'Defesa Civil', legenda: 'Oficina com a Defesa Civil', alt: 'Oficina com a equipe da Defesa Civil e convidados ao redor da mesa' },
  { src: 'fotos/hardware-pasta-termica.webp', cor: '#303234', cat: 'Hardware', legenda: 'Montagem: pasta térmica no Ryzen', alt: 'Aplicando pasta térmica num processador AMD Ryzen, sobre uma placa-mãe Gigabyte', ratio: '3 / 5', pos: '50% 45%' },
  { src: 'fotos/setup.webp', cor: '#363439', cat: 'Hardware', legenda: 'Setup de casa', alt: 'Matheus no setup de casa, com o computador e um quadro de peças de hardware' },
  { src: 'fotos/cindec-cerimonia.webp', cor: '#3b3732', cat: 'Defesa Civil', legenda: 'Cerimônia de premiação no CINDEC', alt: 'Cumprimentos durante a cerimônia de premiação do CINDEC' },
  { src: 'fotos/aec-selfie.webp', cor: '#514b49', cat: 'AeC', legenda: 'AeC · técnico de computador', alt: 'Matheus no escritório da AeC, com o cordão do crachá' },
];
