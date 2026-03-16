import type { Technique } from '@/domain/types'

export const techniques: Technique[] = [
  {
    id: 'reestruturacao-cognitiva',
    name: 'Reestruturação Cognitiva',
    shortDescription: 'Identifica e modifica padrões de pensamento distorcidos.',
    fullDescription:
      'A reestruturação cognitiva é uma das técnicas centrais da TCC. Ela ensina o paciente a identificar pensamentos automáticos negativos, questionar sua validade com evidências e substituí-los por perspectivas mais realistas e equilibradas.',
    steps: [
      'Identificar o pensamento automático negativo',
      'Avaliar as evidências a favor e contra o pensamento',
      'Identificar distorções cognitivas presentes',
      'Formular um pensamento alternativo mais equilibrado',
      'Registrar o novo pensamento e observar o impacto emocional',
    ],
    benefits: [
      'Reduz sintomas de depressão e ansiedade',
      'Aumenta a flexibilidade cognitiva',
      'Melhora a autoestima e autoeficácia',
      'Promove maior tolerância à frustração',
    ],
    indications: ['Depressão', 'Transtornos de ansiedade', 'Fobia social', 'TOC'],
    category: 'cognitive',
  },
  {
    id: 'registro-de-pensamentos',
    name: 'Registro de Pensamentos Disfuncionais',
    shortDescription: 'Diário estruturado para monitorar emoções e cognições.',
    fullDescription:
      'O Registro de Pensamentos Disfuncionais (RPD) é uma ferramenta escrita que ajuda o paciente a capturar situações, emoções e pensamentos em tempo real, facilitando a análise posterior com o terapeuta.',
    steps: [
      'Anotar a situação que gerou desconforto',
      'Registrar as emoções sentidas e sua intensidade (0–100%)',
      'Identificar o pensamento automático associado',
      'Buscar pensamentos alternativos',
      'Reavaliar a intensidade emocional após a reflexão',
    ],
    benefits: [
      'Aumenta a autoconsciência emocional',
      'Facilita o trabalho terapêutico',
      'Desenvolve hábito de autorreflexão',
      'Proporciona evidências concretas de progresso',
    ],
    indications: ['Ansiedade generalizada', 'Depressão', 'Transtornos de humor'],
    category: 'cognitive',
  },
  {
    id: 'exposicao-gradual',
    name: 'Exposição Gradual',
    shortDescription: 'Enfrentamento progressivo de situações temidas.',
    fullDescription:
      'A exposição gradual envolve a criação de uma hierarquia de situações ansiogênicas, partindo das menos para as mais intensas. O paciente é exposto de forma sistemática, aprendendo que o medo diminui naturalmente com o tempo.',
    steps: [
      'Construir uma lista hierárquica de situações temidas (SUDS 0–100)',
      'Começar pela situação de menor ansiedade',
      'Permanecer na situação até a ansiedade reduzir pelo menos 50%',
      'Avançar gradualmente para situações mais desafiadoras',
      'Registrar os progressos e dificuldades',
    ],
    benefits: [
      'Tratamento mais eficaz para fobias',
      'Reduz comportamentos de evitação',
      'Aumenta a autoconfiança',
      'Efeitos duradouros',
    ],
    indications: ['Fobias específicas', 'Transtorno de pânico', 'TEPT', 'TOC'],
    category: 'exposure',
  },
  {
    id: 'ativacao-comportamental',
    name: 'Ativação Comportamental',
    shortDescription: 'Retomada gradual de atividades prazerosas e funcionais.',
    fullDescription:
      'A ativação comportamental parte do princípio de que a depressão é mantida pela inatividade e isolamento. O objetivo é aumentar o engajamento em atividades que geram prazer ou senso de realização, quebrando o ciclo depressivo.',
    steps: [
      'Monitorar atividades diárias e humor associado',
      'Identificar atividades que antes eram prazerosas',
      'Planejar atividades em horários específicos',
      'Iniciar com tarefas simples e aumentar progressivamente',
      'Reforçar conquistas, por menores que sejam',
    ],
    benefits: [
      'Combate a inércia da depressão',
      'Melhora o humor de forma sustentada',
      'Resgata senso de propósito',
      'Reduz isolamento social',
    ],
    indications: ['Depressão maior', 'Distimia', 'Depressão pós-parto'],
    category: 'behavioral',
  },
  {
    id: 'relaxamento-muscular',
    name: 'Relaxamento Muscular Progressivo',
    shortDescription: 'Técnica de tensão e relaxamento muscular sistemático.',
    fullDescription:
      'Desenvolvida por Edmund Jacobson, essa técnica ensina o paciente a reconhecer a diferença entre tensão e relaxamento muscular. Através de contrações e relaxamentos progressivos de grupos musculares, reduz o estresse físico e mental.',
    steps: [
      'Encontrar uma posição confortável em ambiente tranquilo',
      'Começar pelos pés, tensionar os músculos por 5–7 segundos',
      'Relaxar completamente por 20–30 segundos',
      'Avançar pelos grupos musculares: pernas, abdômen, braços, rosto',
      'Finalizar com respiração profunda e observação do corpo',
    ],
    benefits: [
      'Reduz tensão muscular e dores físicas',
      'Diminui ansiedade e estresse',
      'Melhora a qualidade do sono',
      'Aumenta a consciência corporal',
    ],
    indications: ['Ansiedade', 'Insônia', 'Cefaleia tensional', 'Estresse crônico'],
    category: 'relaxation',
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness (Atenção Plena)',
    shortDescription: 'Presença consciente no momento atual sem julgamento.',
    fullDescription:
      'Incorporado à TCC por Jon Kabat-Zinn e expandido por Zindel Segal na MBCT, o mindfulness treina a capacidade de observar pensamentos e emoções sem reagir automaticamente, reduzindo ruminações e aumentando a clareza mental.',
    steps: [
      'Escolher um objeto de atenção (respiração, corpo, sons)',
      'Focar a atenção nesse objeto por alguns minutos',
      'Quando a mente divagar, reconhecer sem julgamento',
      'Suavemente retornar a atenção ao objeto',
      'Praticar diariamente, começando com 5–10 minutos',
    ],
    benefits: [
      'Reduz ruminação e preocupação excessiva',
      'Previne recaídas depressivas',
      'Melhora a regulação emocional',
      'Aumenta bem-estar geral',
    ],
    indications: ['Depressão recorrente', 'Ansiedade', 'Estresse', 'Dor crônica'],
    category: 'mindfulness',
  },
  {
    id: 'solucao-de-problemas',
    name: 'Treino em Solução de Problemas',
    shortDescription: 'Método estruturado para enfrentar desafios cotidianos.',
    fullDescription:
      'Essa técnica ensina o paciente a abordar problemas de forma sistemática, substituindo reações impulsivas ou de evitação por um processo de avaliação e tomada de decisão mais eficaz.',
    steps: [
      'Definir o problema de forma clara e específica',
      'Listar todas as soluções possíveis (sem julgamento)',
      'Avaliar prós e contras de cada solução',
      'Escolher a melhor solução e planejar sua execução',
      'Colocar em prática e avaliar os resultados',
    ],
    benefits: [
      'Aumenta a sensação de controle',
      'Reduz ansiedade frente a problemas',
      'Melhora habilidades de tomada de decisão',
      'Desenvolve autonomia',
    ],
    indications: ['Depressão', 'Ansiedade', 'Estresse no trabalho', 'Conflitos relacionais'],
    category: 'behavioral',
  },
  {
    id: 'role-playing',
    name: 'Role-Playing (Ensaio Comportamental)',
    shortDescription: 'Simulação de situações sociais para treinar habilidades.',
    fullDescription:
      'O ensaio comportamental consiste em simular situações sociais ou desafiadoras dentro da sessão terapêutica. Permite que o paciente pratique novos comportamentos em ambiente seguro antes de executá-los na vida real.',
    steps: [
      'Identificar a situação social desafiadora',
      'Definir o comportamento desejado a praticar',
      'Simular a situação com o terapeuta',
      'Receber feedback e ajustar a resposta',
      'Repetir até ganhar confiança para o mundo real',
    ],
    benefits: [
      'Desenvolve habilidades sociais',
      'Reduz ansiedade social',
      'Aumenta assertividade',
      'Prepara para situações difíceis',
    ],
    indications: ['Fobia social', 'Déficit em habilidades sociais', 'Ansiedade de desempenho'],
    category: 'behavioral',
  },
]
