import fotoPrincipal from '../assets/foto-principal.png'
import t2017 from '../assets/t-2017.png'
import t2021 from '../assets/t-2021.png'
import t2023 from '../assets/t-2023.png'
import t2025Ufu from '../assets/t-2025-ufu.png'
import t2025Pos from '../assets/t-2025-pos.png'
import t2025Podcast from '../assets/t-2025-podcast.png'
import t2026Palestra from '../assets/t-2026-palestra.png'
import t2026Consultoria from '../assets/t-2026-consultoria.png'
import t2026Workshop from '../assets/t-2026-workshop.png'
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
  { rotulo: 'Trajetória', href: '#trajetoria' },
  { rotulo: 'Cursos', href: '#cursos' },
  { rotulo: 'Palestras', href: '#palestras' },
  { rotulo: 'Casos', href: '#casos' },
  { rotulo: 'Contato', href: '#contato' },
]

export type Numero = { valor: number; sufixo: string; rotulo: string; exemplo?: boolean }

export const numeros: Numero[] = [
  { valor: 9, sufixo: '+', rotulo: 'anos de jornada' },
  { valor: 600, sufixo: '+', rotulo: 'alunos formados', exemplo: true },
  { valor: 40, sufixo: '+', rotulo: 'turmas de cursos', exemplo: true },
  { valor: 60, sufixo: '+', rotulo: 'palestras e workshops', exemplo: true },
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

export type ItemTrajetoria = { ano: string; titulo: string; texto: string; imagem: string }

export const trajetoria: ItemTrajetoria[] = [
  {
    ano: '2017',
    titulo: 'A primeira apresentação',
    texto: '6º período da faculdade, na Unitri: "Avaliação Funcional do Atleta". Nervoso, mas começando.',
    imagem: t2017,
  },
  {
    ano: '2021',
    titulo: 'Primeiro curso, em plena pandemia',
    texto: 'Princípios fundamentais da terapia manual para as primeiras turmas.',
    imagem: t2021,
  },
  {
    ano: '2023',
    titulo: 'Ao lado do médico que me operou',
    texto: 'Palestrante do curso de joelho, unindo a experiência de paciente e de terapeuta.',
    imagem: t2023,
  },
  {
    ano: '2025',
    titulo: 'Aula na Universidade Federal de Uberlândia',
    texto: 'O conceito Foot Core apresentado a alunos de fisioterapia da UFU.',
    imagem: t2025Ufu,
  },
  {
    ano: '2025',
    titulo: 'De aluno a palestrante na pós',
    texto: 'Palmilhas no contexto da dor, na mesma pós-graduação em que me formei.',
    imagem: t2025Pos,
  },
  {
    ano: '2025',
    titulo: 'Convidado do podcast Ritmo Certo',
    texto: 'Corrida, lesões e o papel da fisioterapia na performance.',
    imagem: t2025Podcast,
  },
  {
    ano: '2026',
    titulo: 'Empreendedorismo no Seufisio Experience',
    texto: '"Como se posicionar como marca no mercado" para fisioterapeutas.',
    imagem: t2026Palestra,
  },
  {
    ano: '2026',
    titulo: 'Consultoria para o varejo de tênis',
    texto: '"Comece pelo corredor, não pelo tênis": biomecânica aplicada à venda.',
    imagem: t2026Consultoria,
  },
  {
    ano: '2026',
    titulo: 'Workshop para estudantes de medicina',
    texto: 'Baropodometria e análise da pisada na prática.',
    imagem: t2026Workshop,
  },
]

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
export const imagemPodcast = t2025Podcast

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
  { titulo: 'Pós-graduação', instituicao: 'IBRAESP' },
  { titulo: 'Graduação em Fisioterapia', instituicao: 'Unitri' },
]
