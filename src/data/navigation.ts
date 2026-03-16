import type { NavigationItem } from '@/domain/types'

export const navigationItems: NavigationItem[] = [
  {
    label: 'Início',
    href: '/',
    description: 'Página principal',
  },
  {
    label: 'Sobre Mim',
    href: '/sobre',
    description: 'Conheça a Psicóloga Mariana Righi',
  },
  {
    label: 'O que é TCC',
    href: '/o-que-e-tcc',
    description: 'Fundamentos da Terapia Cognitivo-Comportamental',
  },
  {
    label: 'Técnicas',
    href: '/tecnicas',
    description: 'Principais técnicas terapêuticas',
  },
  {
    label: 'Pioneiros',
    href: '/pioneiros',
    description: 'Pesquisadores e terapeutas que moldaram a TCC',
  },
  {
    label: 'Recursos',
    href: '/recursos',
    description: 'Links, livros e materiais úteis',
  },
]
