import fotoPrincipal from '../assets/foto-principal.png'
import fotoPodcast from '../assets/t-2025-podcast.png'
import fotoConsultoria from '../assets/t-2026-consultoria.png'
import cLca from '../assets/c-lca.webp'
import cTerapiaManual from '../assets/c-terapia-manual.webp'
import cManipulacao from '../assets/c-manipulacao.webp'
import cPrincipios from '../assets/c-principios.webp'
import cPalestraColuna from '../assets/c-palestra-coluna.webp'

export const imagemDestaque = fotoPrincipal

export const WHATSAPP = '5534996579293'
export const INSTAGRAM = 'https://www.instagram.com/hugoesa/'

export function linkWhatsapp(mensagem: string): string {
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`
}

export const linksNavegacao = [
  { rotulo: 'Sobre', href: '#sobre' },
  { rotulo: 'Mentoria', href: '#mentoria' },
  { rotulo: 'Palestras', href: '#palestras' },
  { rotulo: 'Casos', href: '#casos' },
  { rotulo: 'Atendimento', href: '#atendimento' },
]

/** Card do topo, abaixo da foto. Textos definidos pelo Hugo. */
export const credenciais = [
  'Fisioterapeuta | CREFITO – 4/276622-F',
  'Sócio proprietário Evidence Instituto Clínico & Evidence Foot Center – Uberlândia/MG',
  'Pós Graduação em Fisioterapia Traumato-Ortopédica',
]

export type Numero = { valor: number; sufixo: string; rotulo: string; detalhe?: string }

export const numeros: Numero[] = [
  { valor: 8, sufixo: '+', rotulo: 'anos de jornada' },
  { valor: 400, sufixo: '+', rotulo: 'alunos formados', detalhe: 'graduação, pós-graduação e cursos' },
  { valor: 500, sufixo: '+', rotulo: 'pacientes beneficiados com palmilhas' },
]

export type BlocoSobre = { icone: 'stethoscope' | 'footprints' | 'graduation' | 'mic' | 'target'; titulo: string; texto: string }

/** Bio escrita pelo Hugo, um parágrafo por caixinha. Os títulos das caixinhas foram criados para o protótipo. */
export const sobre: BlocoSobre[] = [
  {
    icone: 'stethoscope',
    titulo: 'Experiência clínica',
    texto:
      'Fisioterapeuta em Uberlândia/MG, com mais de 8 anos de experiência na área de Ortopedia e Traumatologia, desenvolvendo uma atuação pautada na excelência clínica, no conhecimento científico e na constante evolução profissional.',
  },
  {
    icone: 'footprints',
    titulo: 'Evidence Instituto Clínico & Foot Center',
    texto:
      'É sócio-proprietário da Evidence Instituto Clínico e fundador do Evidence Foot Center, centro especializado em tornozelo e pé, onde atua na avaliação e reabilitação de disfunções musculoesqueléticas, além do desenvolvimento e da confecção de palmilhas terapêuticas personalizadas.',
  },
  {
    icone: 'graduation',
    titulo: 'Ensino e mentoria',
    texto:
      'Sua atuação também se estende à educação e ao desenvolvimento profissional. É professor de pós-graduação e idealizador de um programa de mentoria voltado a fisioterapeutas e estudantes de Fisioterapia, com o propósito de desenvolver competências, ampliar oportunidades e preparar profissionais para se destacarem no mercado de trabalho.',
  },
  {
    icone: 'mic',
    titulo: 'Palestras e consultoria',
    texto:
      'Além disso, atua como palestrante em eventos acadêmicos e realiza consultorias especializadas em treinamento comercial para lojas de tênis, integrando conhecimentos de biomecânica, análise da pisada e orientação técnica para qualificar a experiência de compra e a indicação de calçados.',
  },
  {
    icone: 'target',
    titulo: 'Propósito',
    texto:
      'Sua trajetória conecta assistência clínica, ensino e consultoria, transformando conhecimento técnico em resultados e contribuindo para o desenvolvimento da Fisioterapia e do mercado esportivo.',
  },
]

export type Especialidade = { icone: 'footprints' | 'bone' | 'hand' | 'activity'; titulo: string; texto: string }

export const especialidades: Especialidade[] = [
  {
    icone: 'footprints',
    titulo: 'Pé e tornozelo',
    texto: 'Avaliação biomecânica, baropodometria e tratamento de fascite, entorses e dores do corredor.',
  },
  {
    icone: 'bone',
    titulo: 'Joelho e LCA',
    texto: 'Reabilitação pós-operatória do ligamento cruzado anterior com retorno seguro ao esporte.',
  },
  {
    icone: 'hand',
    titulo: 'Terapia manual e coluna',
    texto: 'Mobilização e manipulação articular baseadas em evidência para dor lombar e cervical.',
  },
  {
    icone: 'activity',
    titulo: 'Biomecânica e palmilhas',
    texto: 'Palmilhas personalizadas e o conceito Foot Core aplicados à performance e à dor.',
  },
]

/** Destaque da mentoria no topo da seção de cursos. Texto adaptado da bio do Hugo. */
export const mentoria = {
  titulo: 'Programa de Mentoria',
  texto:
    'Voltado a fisioterapeutas e estudantes de Fisioterapia, com o propósito de desenvolver competências, ampliar oportunidades e preparar profissionais para se destacarem no mercado de trabalho.',
}

/** Consultoria em treinamento comercial para lojas de tênis, em destaque na seção de palestras. */
export const consultoria = {
  titulo: 'Consultoria para lojas de tênis',
  texto:
    'Treinamento comercial que integra biomecânica, análise da pisada e orientação técnica para qualificar a experiência de compra e a indicação de calçados.',
  imagem: fotoConsultoria,
}

export type Curso = {
  titulo: string
  chamada: string
  imagem: string
  formato: string
  publico: string
  destaques: string[]
}

export const cursos: Curso[] = [
  {
    titulo: 'Terapia Manual Aplicada',
    chamada: 'O curso mais procurado: técnica, raciocínio clínico e muita prática.',
    imagem: cTerapiaManual,
    formato: 'Presencial · 2 dias',
    publico: 'Fisioterapeutas e estudantes',
    destaques: ['Mobilização articular', 'Raciocínio clínico', 'Prática supervisionada'],
  },
  {
    titulo: 'LCA Experience',
    chamada: 'Biomecânica e reabilitação do joelho com excelência prática.',
    imagem: cLca,
    formato: 'Presencial · 2 dias',
    publico: 'Fisioterapeutas',
    destaques: ['Pós-operatório de LCA', 'Critérios de retorno ao esporte', 'Casos reais'],
  },
  {
    titulo: 'Manipulação e Mobilização da Coluna',
    chamada: 'Técnicas de alta velocidade e mobilização com segurança.',
    imagem: cManipulacao,
    formato: 'Presencial · 2 dias',
    publico: 'Fisioterapeutas',
    destaques: ['Cervical, torácica e lombar', 'Indicações e contraindicações', 'Hands-on'],
  },
  {
    titulo: 'Princípios da Prática Clínica',
    chamada: 'A base para quem está começando na terapia manual articular.',
    imagem: cPrincipios,
    formato: 'Presencial · 2 dias',
    publico: 'Estudantes e recém-formados',
    destaques: ['Avaliação', 'Fundamentos', 'Primeiros atendimentos'],
  },
]

export const temasPalestras = [
  'Terapia manual aplicada à coluna',
  'Palmilhas no contexto da dor',
  'Avaliação funcional do atleta',
  'O conceito Foot Core',
  'Como se posicionar como marca no mercado',
  'Comece pelo corredor, não pelo tênis',
]

export const imagemPalestra = cPalestraColuna
export const imagemPodcast = fotoPodcast

export type Caso = { paciente: string; queixa: string; abordagem: string; resultado: string }

export const casos: Caso[] = [
  {
    paciente: 'Corredora amadora, 34 anos',
    queixa: 'Fascite plantar havia 8 meses, sem conseguir correr mais de 3 km.',
    abordagem: 'Avaliação baropodométrica, palmilha personalizada e fortalecimento Foot Core.',
    resultado: 'Completou a meia maratona 5 meses depois, sem dor.',
  },
  {
    paciente: 'Jogador de futebol, 27 anos',
    queixa: 'Reconstrução do LCA e medo de voltar a jogar.',
    abordagem: 'Reabilitação por fases com testes de força e salto como critério de alta.',
    resultado: 'Retorno ao campo em 9 meses, com simetria de força acima de 90%.',
  },
  {
    paciente: 'Professora, 45 anos',
    queixa: 'Lombalgia crônica, com crises frequentes que a afastavam do trabalho.',
    abordagem: 'Terapia manual, educação em dor e exercício progressivo.',
    resultado: 'Zero afastamentos nos últimos 12 meses.',
  },
]

export const clinicas = [
  {
    nome: 'Evidence Instituto Clínico',
    texto: 'Saúde, reabilitação e performance, com uma equipe multidisciplinar em Uberlândia-MG.',
    instagram: 'https://www.instagram.com/evidenceinstitutoclinico/',
    perfil: '@evidenceinstitutoclinico',
  },
  {
    nome: 'Evidence Foot Center',
    texto: 'Centro especializado em tornozelo e pé, com avaliação da pisada e palmilhas.',
    instagram: 'https://www.instagram.com/footcenterevidence/',
    perfil: '@footcenterevidence',
  },
]

export const formacao = [
  { titulo: 'Pós-graduação em Fisioterapia Traumato-Ortopédica', instituicao: 'IBRAESP' },
  { titulo: 'Graduação em Fisioterapia', instituicao: 'Unitri' },
]
