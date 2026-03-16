import type { ResourceLink } from '@/domain/types'

export const resources: ResourceLink[] = [
  // Organizações e Institutos
  {
    id: 'abptcc',
    title: 'ABPTCC – Associação Brasileira de Psicoterapias Cognitivas',
    description:
      'Principal associação brasileira de TCC, com eventos, publicações e formações reconhecidas.',
    url: 'https://www.abptcc.org.br',
    category: 'organization',
    type: 'website',
    language: 'pt',
    isFree: true,
  },
  {
    id: 'beck-institute',
    title: 'Beck Institute for Cognitive Behavior Therapy',
    description:
      'Instituto fundado por Aaron Beck, oferece treinamentos, recursos e pesquisas sobre TCC.',
    url: 'https://beckinstitute.org',
    category: 'organization',
    type: 'website',
    language: 'en',
    isFree: true,
  },
  {
    id: 'abct',
    title: 'ABCT – Association for Behavioral and Cognitive Therapies',
    description:
      'Maior organização científica de TCC do mundo, com publicações, eventos e recursos clínicos.',
    url: 'https://www.abct.org',
    category: 'organization',
    type: 'website',
    language: 'en',
    isFree: true,
  },
  {
    id: 'cfp',
    title: 'CFP – Conselho Federal de Psicologia',
    description:
      'Órgão regulador da profissão no Brasil, com resoluções, publicações e busca por psicólogos.',
    url: 'https://cfp.org.br',
    category: 'organization',
    type: 'website',
    language: 'pt',
    isFree: true,
  },

  // Revistas Científicas
  {
    id: 'revista-brasileira-terapias',
    title: 'Revista Brasileira de Terapias Cognitivas',
    description:
      'Publicação científica da ABPTCC com artigos, estudos de caso e revisões sobre TCC no Brasil.',
    url: 'https://rbtc.org.br',
    category: 'journal',
    type: 'website',
    language: 'pt',
    isFree: true,
  },
  {
    id: 'cognitive-therapy-research',
    title: 'Cognitive Therapy and Research (Springer)',
    description:
      'Periódico científico de referência mundial em pesquisas sobre terapia cognitiva.',
    url: 'https://link.springer.com/journal/10608',
    category: 'journal',
    type: 'website',
    language: 'en',
    isFree: false,
  },
  {
    id: 'behaviour-research-therapy',
    title: 'Behaviour Research and Therapy (Elsevier)',
    description:
      'Um dos principais periódicos sobre terapia comportamental e cognitiva com alta fator de impacto.',
    url: 'https://www.sciencedirect.com/journal/behaviour-research-and-therapy',
    category: 'journal',
    type: 'website',
    language: 'en',
    isFree: false,
  },

  // Ferramentas e Materiais Clínicos
  {
    id: 'psychology-tools',
    title: 'Psychology Tools',
    description:
      'Biblioteca com centenas de fichas de trabalho, exercícios e psicoeducação em TCC, muitos gratuitos.',
    url: 'https://www.psychologytools.com',
    category: 'tool',
    type: 'website',
    language: 'en',
    isFree: true,
  },
  {
    id: 'getselfhelp',
    title: 'Get Self Help (Carol Vivyan)',
    description:
      'Recursos gratuitos de autoajuda baseados em TCC, incluindo planilhas e guias de técnicas.',
    url: 'https://www.getselfhelp.co.uk',
    category: 'tool',
    type: 'website',
    language: 'en',
    isFree: true,
  },
  {
    id: 'cbt-thought-diary',
    title: 'CBT Thought Diary (App)',
    description:
      'Aplicativo para registro de pensamentos, emoções e reestruturação cognitiva no celular.',
    url: 'https://www.cbtthoughtdiary.com',
    category: 'tool',
    type: 'website',
    language: 'en',
    isFree: true,
  },

  // Cursos e Formações
  {
    id: 'coursera-cbt',
    title: 'CBT for Mental Health (Yale – Coursera)',
    description:
      'Curso gratuito sobre fundamentos da TCC aplicada à saúde mental, ministrado pela Universidade de Yale.',
    url: 'https://www.coursera.org/learn/cbt',
    category: 'course',
    type: 'video',
    language: 'en',
    isFree: true,
  },
  {
    id: 'pucrs-especializacao',
    title: 'Especialização em TCC – PUCRS',
    description:
      'Programa de especialização em Terapia Cognitivo-Comportamental da PUCRS, referência no Brasil.',
    url: 'https://www.pucrs.br/humanidades/psicologia',
    category: 'course',
    type: 'website',
    language: 'pt',
    isFree: false,
  },

  // Pesquisas e Artigos
  {
    id: 'pubmed-cbt',
    title: 'PubMed – Pesquisas sobre CBT',
    description:
      'Base de dados com milhares de estudos científicos sobre TCC publicados em periódicos revisados por pares.',
    url: 'https://pubmed.ncbi.nlm.nih.gov/?term=cognitive+behavioral+therapy',
    category: 'research',
    type: 'website',
    language: 'en',
    isFree: true,
  },
  {
    id: 'scielo-tcc',
    title: 'SciELO – Terapia Cognitivo-Comportamental',
    description:
      'Artigos científicos em português sobre TCC publicados em periódicos brasileiros e latino-americanos.',
    url: 'https://search.scielo.org/?q=terapia+cognitivo-comportamental',
    category: 'research',
    type: 'website',
    language: 'pt',
    isFree: true,
  },
]
