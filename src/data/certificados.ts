import type { Text, Txt } from '../i18n/lang';

/*
 * CERTIFICADOS, em português e inglês.
 * - "area" é o filtro (a versão em português é a chave).
 * - "validar" é o link de verificação do emissor (Credly, Microsoft Learn, Alura, Udemy, DIO...).
 * - "pdf" é opcional: coloque o arquivo em public/certificados/.
 * - "logo" é opcional: um arquivo em public/icons/ ou public/certificados/.
 *   Sem logo, aparecem as duas primeiras letras do emissor.
 * - Um título que começa com "[" vira um card tracejado (espaço reservado).
 */
export type Certificado = {
  titulo: Text;
  emissor: Text;
  area: Txt;
  data?: Text;
  tipo?: Text;
  papel?: Text;
  expira?: Text;
  credencial?: string;
  validar?: string;
  rotulo?: Text;
  pdf?: string;
  logo?: string;
  destaque?: boolean;
};

const AREA = {
  premios: { pt: 'Prêmios', en: 'Awards' },
  formacao: { pt: 'Formação', en: 'Education' },
  ia: { pt: 'IA', en: 'AI' },
  dados: { pt: 'Dados', en: 'Data' },
  infra: { pt: 'Infra', en: 'Infra' },
  gestao: { pt: 'Gestão', en: 'Management' },
} satisfies Record<string, Txt>;

// brasão da PUC Minas (do ícone oficial em pucminas.br, sem o texto, que já aparece ao lado)
const PUC_LOGO = '/icons/pucminas.webp';

const SISTEC = { pt: 'Validar no SISTEC', en: 'Verify on SISTEC' };

export const CERTIFICADOS: Certificado[] = [
  { titulo: { pt: 'Projeto Destaque: Dover', en: 'Featured Project: Dover' },
    emissor: { pt: 'PUC Minas · Análise e Desenvolvimento de Sistemas', en: 'PUC Minas · Systems Analysis and Development' },
    area: AREA.premios, data: { pt: '2º sem. de 2025', en: '2nd semester 2025' },
    tipo: { pt: 'Destaque do Eixo 4', en: 'Track 4 highlight' }, papel: { pt: 'Líder da equipe de 6', en: 'Leader of a team of 6' },
    pdf: '/certificados/dover-projeto-destaque-puc-minas.pdf', destaque: true, logo: PUC_LOGO },
  { titulo: { pt: 'Graduação em Análise e Desenvolvimento de Sistemas', en: 'Undergraduate Degree in Systems Analysis and Development' },
    emissor: 'PUC Minas', area: AREA.formacao, data: { pt: 'jul. de 2026', en: 'Jul 2026' },
    tipo: { pt: 'Diploma de nível superior (tecnólogo)', en: 'Higher education diploma (technologist)' },
    credencial: '338.338.f7e5a8ca2ab9',
    validar: 'https://web.sistemas.pucminas.br/SGA.Administrativo/CNC/ConsultaPublica/Index?CodigoVerificacao=338.338.f7e5a8ca2ab9&ExibirApenasConsulta=true',
    rotulo: { pt: 'Validar diploma', en: 'Verify diploma' }, logo: PUC_LOGO },
  { titulo: { pt: 'Qualificação Profissional em Analista de Software (Análise e Desenvolvimento de Sistemas)', en: 'Professional Qualification: Software Analyst (Systems Analysis and Development)' },
    emissor: 'PUC Minas', area: AREA.formacao, data: { pt: 'mar. de 2026', en: 'Mar 2026' },
    credencial: '44B5DA974A068C69027B50F2C12DB27D', validar: 'https://web.sistemas.pucminas.br/GAD/DOC/Verificador',
    rotulo: { pt: 'Validar na PUC Minas', en: 'Verify at PUC Minas' }, logo: PUC_LOGO },
  { titulo: 'AI Fluency: Framework & Foundations', emissor: 'Anthropic', area: AREA.ia, data: { pt: 'out. de 2026', en: 'Oct 2026' },
    credencial: 'j2idxufixzmt', validar: 'https://verify.skilljar.com/c/j2idxufixzmt', logo: '/icons/anthropic.svg' },
  { titulo: { pt: 'Imersão Inteligência Artificial, 2ª edição', en: 'Artificial Intelligence Immersion, 2nd edition' },
    emissor: 'Alura', area: AREA.ia, data: { pt: 'ago. de 2025', en: 'Aug 2025' },
    credencial: 'a3774fef-c4d8-4fd7-ae13-a069ccd79904', validar: 'https://cursos.alura.com.br/immersion/certificate/a3774fef-c4d8-4fd7-ae13-a069ccd79904' },
  { titulo: { pt: 'Imersão Dados com Python', en: 'Data with Python Immersion' },
    emissor: 'Alura', area: AREA.dados, data: { pt: 'ago. de 2025', en: 'Aug 2025' },
    credencial: '0d665cc9-1805-4977-81bd-04a82e8b57dd', validar: 'https://cursos.alura.com.br/immersion/certificate/0d665cc9-1805-4977-81bd-04a82e8b57dd', logo: '/icons/python.svg' },
  { titulo: { pt: 'Certificação Red Hat: Linux e RHCSA', en: 'Red Hat Certification: Linux and RHCSA' },
    emissor: 'Red Hat', area: AREA.infra, data: { pt: 'set. de 2024', en: 'Sep 2024' },
    expira: { pt: 'Expirou em set. de 2026', en: 'Expired Sep 2026' }, logo: '/icons/redhat.svg' },
  { titulo: 'ITIL® v3 Foundation', emissor: 'Ka Solution', area: AREA.gestao, data: { pt: 'dez. de 2024', en: 'Dec 2024' } },
  { titulo: { pt: 'Técnico em Tecnologia da Informação', en: 'Information Technology Technician' },
    emissor: 'Escola Politécnica Brasileira', area: AREA.formacao,
    credencial: '76248/111815236CM', validar: 'https://sistec.mec.gov.br/validadenacional', rotulo: SISTEC },
  { titulo: { pt: 'Técnico em Eletrônica', en: 'Electronics Technician' },
    emissor: 'Escola Politécnica Brasileira', area: AREA.formacao,
    credencial: '82282/111608282CM', validar: 'https://sistec.mec.gov.br/validadenacional', rotulo: SISTEC },
  { titulo: { pt: 'LGPD', en: 'LGPD (Brazilian Data Protection Law)' }, emissor: 'Serpro', area: AREA.gestao },
];
