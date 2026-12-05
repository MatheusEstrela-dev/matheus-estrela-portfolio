/*
 * CERTIFICADOS
 * - "validar" é o link de verificação do emissor (Credly, Microsoft Learn, Alura, Udemy, DIO...).
 * - "pdf" é opcional: coloque o arquivo em public/certificados/.
 * - "logo" é opcional: um arquivo em public/icons/ ou public/certificados/.
 *   Sem logo, aparecem as duas primeiras letras do emissor.
 * - Um título que começa com "[" vira um card tracejado (espaço reservado).
 */
export type Certificado = {
  titulo: string;
  emissor: string;
  area: string;
  data?: string;
  tipo?: string;
  papel?: string;
  expira?: string;
  credencial?: string;
  validar?: string;
  rotulo?: string;
  pdf?: string;
  logo?: string;
  destaque?: boolean;
};

export const CERTIFICADOS: Certificado[] = [
  { titulo: 'Projeto Destaque: Dover', emissor: 'PUC Minas · Análise e Desenvolvimento de Sistemas', area: 'Prêmios', data: '2º sem. de 2025', tipo: 'Destaque do Eixo 4', papel: 'Líder da equipe de 6', pdf: 'certificados/dover-projeto-destaque-puc-minas.pdf', destaque: true },
  { titulo: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', emissor: 'PUC Minas', area: 'Formação', data: 'jul. de 2026', tipo: 'Diploma', credencial: '338.338.f7e5a8ca2ab9', validar: 'https://web.sistemas.pucminas.br/SGA.Administrativo/CNC/ConsultaPublica/Index?CodigoVerificacao=338.338.f7e5a8ca2ab9&ExibirApenasConsulta=true', rotulo: 'Validar diploma' },
  { titulo: 'Qualificação Profissional em Analista de Software (Análise e Desenvolvimento de Sistemas)', emissor: 'PUC Minas', area: 'Formação', data: 'mar. de 2026', credencial: '44B5DA974A068C69027B50F2C12DB27D', validar: 'https://web.sistemas.pucminas.br/GAD/DOC/Verificador', rotulo: 'Validar na PUC Minas' },
  { titulo: 'AI Fluency: Framework & Foundations', emissor: 'Anthropic', area: 'IA', data: 'out. de 2026', credencial: 'j2idxufixzmt', validar: 'https://verify.skilljar.com/c/j2idxufixzmt', logo: 'icons/anthropic.svg' },
  { titulo: 'Imersão Inteligência Artificial, 2ª edição', emissor: 'Alura', area: 'IA', data: 'ago. de 2025', credencial: 'a3774fef-c4d8-4fd7-ae13-a069ccd79904', validar: 'https://cursos.alura.com.br/immersion/certificate/a3774fef-c4d8-4fd7-ae13-a069ccd79904' },
  { titulo: 'Imersão Dados com Python', emissor: 'Alura', area: 'Dados', data: 'ago. de 2025', credencial: '0d665cc9-1805-4977-81bd-04a82e8b57dd', validar: 'https://cursos.alura.com.br/immersion/certificate/0d665cc9-1805-4977-81bd-04a82e8b57dd', logo: 'icons/python.svg' },
  { titulo: 'Certificação Red Hat: Linux e RHCSA', emissor: 'Red Hat', area: 'Infra', data: 'set. de 2024', expira: 'Expirou em set. de 2026', logo: 'icons/redhat.svg' },
  { titulo: 'ITIL® v3 Foundation', emissor: 'Ka Solution', area: 'Gestão', data: 'dez. de 2024' },
  { titulo: 'Técnico em Tecnologia da Informação', emissor: 'Escola Politécnica Brasileira', area: 'Formação', credencial: '76248/111815236CM', validar: 'https://sistec.mec.gov.br/validadenacional', rotulo: 'Validar no SISTEC' },
  { titulo: 'Técnico em Eletrônica', emissor: 'Escola Politécnica Brasileira', area: 'Formação', credencial: '82282/111608282CM', validar: 'https://sistec.mec.gov.br/validadenacional', rotulo: 'Validar no SISTEC' },
  { titulo: 'LGPD', emissor: 'Serpro', area: 'Gestão' },
];
