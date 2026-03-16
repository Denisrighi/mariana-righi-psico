export interface NavigationItem {
  label: string
  href: string
  description?: string
}

export interface ContentCard {
  id: string
  title: string
  description: string
  icon?: string
  href?: string
  tags?: string[]
}

export interface ResourceLink {
  id: string
  title: string
  description: string
  url: string
  category: ResourceCategory
  type: ResourceType
  language: 'pt' | 'en' | 'es'
  isFree: boolean
}

export type ResourceCategory =
  | 'research'
  | 'book'
  | 'organization'
  | 'tool'
  | 'course'
  | 'journal'

export type ResourceType = 'website' | 'pdf' | 'video' | 'article'

export interface Technique {
  id: string
  name: string
  shortDescription: string
  fullDescription: string
  steps: string[]
  benefits: string[]
  indications: string[]
  category: TechniqueCategory
}

export type TechniqueCategory =
  | 'cognitive'
  | 'behavioral'
  | 'mindfulness'
  | 'exposure'
  | 'relaxation'

export interface FAQItem {
  question: string
  answer: string
}

export interface Therapist {
  name: string
  period: string
  approach: string
  description: string
  contributions: string[]
}
