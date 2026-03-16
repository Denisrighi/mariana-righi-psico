import type { Therapist } from '@/domain/types'

export const therapists: Therapist[] = [
  {
    name: 'Aaron T. Beck',
    period: '1921 – 2021',
    approach: 'Terapia Cognitiva',
    description:
      'Psiquiatra americano considerado o pai da Terapia Cognitiva. Desenvolveu o modelo cognitivo da depressão ao observar que pensamentos distorcidos desempenham papel central nos transtornos emocionais.',
    contributions: [
      'Desenvolveu a Terapia Cognitiva (TC) nos anos 1960',
      'Criou a Escala de Depressão de Beck (BDI)',
      'Fundou o Beck Institute for Cognitive Behavior Therapy',
      'Publicou mais de 600 artigos científicos',
    ],
  },
  {
    name: 'Albert Ellis',
    period: '1913 – 2007',
    approach: 'Terapia Racional-Emotiva Comportamental (TREC)',
    description:
      'Psicólogo americano que desenvolveu a TREC, precursora da TCC. Enfatizava que não são os eventos em si, mas as crenças irracionais sobre eles, que causam sofrimento emocional.',
    contributions: [
      'Criou a Terapia Racional-Emotiva (1955), renomeada para TREC',
      'Introduziu o modelo ABC (Evento – Crença – Consequência)',
      'Fundou o Albert Ellis Institute em Nova York',
      'Influenciou diretamente o desenvolvimento da TCC moderna',
    ],
  },
  {
    name: 'B. F. Skinner',
    period: '1904 – 1990',
    approach: 'Behaviorismo Radical',
    description:
      'Psicólogo americano que desenvolveu a análise do comportamento e o conceito de condicionamento operante. Sua obra influenciou profundamente as técnicas comportamentais integradas na TCC.',
    contributions: [
      'Desenvolveu a teoria do condicionamento operante',
      'Criou a caixa de Skinner e estudos de reforço',
      'Escreveu "O Comportamento dos Organismos" (1938)',
      'Base para técnicas de modificação comportamental na TCC',
    ],
  },
  {
    name: 'Ivan Pavlov',
    period: '1849 – 1936',
    approach: 'Condicionamento Clássico',
    description:
      'Fisiologista russo que descobriu o condicionamento clássico ao estudar reflexos em cães. Seu trabalho estabeleceu a base científica para a compreensão da aprendizagem de respostas emocionais e fobias.',
    contributions: [
      'Descobriu o condicionamento clássico (reflexo pavloviano)',
      'Nobel de Fisiologia ou Medicina em 1904',
      'Modelo para entender a aquisição de medos e fobias',
      'Base para técnicas de extinção usadas na TCC',
    ],
  },
  {
    name: 'Joseph Wolpe',
    period: '1915 – 1997',
    approach: 'Dessensibilização Sistemática',
    description:
      'Psiquiatra sul-africano que desenvolveu a dessensibilização sistemática, técnica fundamental para o tratamento de fobias. Popularizou a noção de que medos condicionados podem ser descondicionados.',
    contributions: [
      'Desenvolveu a dessensibilização sistemática (1958)',
      'Introduziu o conceito de inibição recíproca',
      'Criou a escala SUDS de unidades subjetivas de desconforto',
      'Pioneiro na terapia comportamental baseada em evidências',
    ],
  },
  {
    name: 'Marsha Linehan',
    period: '1943 –',
    approach: 'Terapia Comportamental Dialética (DBT)',
    description:
      'Psicóloga americana que desenvolveu a DBT, uma derivação da TCC especialmente eficaz para transtorno de personalidade borderline e desregulação emocional severa.',
    contributions: [
      'Criou a Terapia Comportamental Dialética (DBT) nos anos 1980',
      'Integrou mindfulness às técnicas cognitivo-comportamentais',
      'Desenvolveu módulos de regulação emocional e tolerância ao mal-estar',
      'Evidências robustas para comportamento suicida e autolesão',
    ],
  },
  {
    name: 'Zindel Segal',
    period: '1956 –',
    approach: 'Terapia Cognitiva Baseada em Mindfulness (MBCT)',
    description:
      'Psicólogo canadense que, junto com Mark Williams e John Teasdale, desenvolveu a MBCT — uma integração da meditação mindfulness com a terapia cognitiva para prevenir recaídas depressivas.',
    contributions: [
      'Co-desenvolveu a MBCT (Mindfulness-Based Cognitive Therapy)',
      'Demonstrou eficácia na prevenção de recaídas em depressão',
      'Expandiu a TCC para além do consultório com práticas meditativas',
      'Co-autor do livro "Mindfulness para a Depressão"',
    ],
  },
]
