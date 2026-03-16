import type { Metadata } from 'next'
import { ExternalLink, Globe, BookOpen, FlaskConical, Wrench, GraduationCap, BookMarked } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Divider } from '@/components/ui/Divider'
import { resources } from '@/data/resources'
import type { ResourceCategory } from '@/domain/types'

export const metadata: Metadata = {
  title: 'Recursos',
  description:
    'Links úteis sobre TCC: organizações, revistas científicas, ferramentas clínicas, cursos e bases de dados de pesquisa.',
}

const categoryConfig: Record<
  ResourceCategory,
  { label: string; icon: React.ElementType; color: string }
> = {
  organization: {
    label: 'Organizações',
    icon: Globe,
    color: 'bg-[#FBF7E8] text-[#7A5406] border-[#EDD98A]',
  },
  journal: {
    label: 'Revistas Científicas',
    icon: BookOpen,
    color: 'bg-[#EDE9DC] text-[#5C4E34] border-[#C0B594]',
  },
  research: {
    label: 'Pesquisas',
    icon: FlaskConical,
    color: 'bg-[#F0EAF8] text-[#4A3A6A] border-[#C0A8E8]',
  },
  tool: {
    label: 'Ferramentas',
    icon: Wrench,
    color: 'bg-[#EAF0F5] text-[#2A3A5A] border-[#A8C0D8]',
  },
  course: {
    label: 'Cursos',
    icon: GraduationCap,
    color: 'bg-[#EAF5EA] text-[#2A5A2A] border-[#A8D8A8]',
  },
  book: {
    label: 'Livros',
    icon: BookMarked,
    color: 'bg-[#F5EAEA] text-[#5A2A2A] border-[#D8A8A8]',
  },
}

const categoryOrder: ResourceCategory[] = [
  'organization',
  'journal',
  'research',
  'tool',
  'course',
  'book',
]

export default function RecursosPage() {
  const grouped = categoryOrder.reduce<Record<ResourceCategory, typeof resources>>(
    (acc, cat) => {
      acc[cat] = resources.filter((r) => r.category === cat)
      return acc
    },
    {} as Record<ResourceCategory, typeof resources>,
  )

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FAFAF7] to-[#F5F3EC] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4">Recursos</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1C1A14] leading-tight mb-6 max-w-3xl">
            Recursos sobre TCC
          </h1>
          <p className="text-lg text-[#5C4E34] leading-relaxed max-w-2xl">
            Uma curadoria de organizações, revistas científicas, ferramentas clínicas, cursos e
            bases de dados para aprofundar seu conhecimento na Terapia Cognitivo-Comportamental.
          </p>
        </div>
      </section>

      {/* Aviso */}
      <section className="bg-[#FBF7E8] border-y border-[#EDD98A] py-4">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm text-[#7A5406] text-center">
            <strong>Nota:</strong> Os links externos abrem em nova aba. Este site não possui
            vínculo com as organizações listadas — são indicações educativas.
          </p>
        </div>
      </section>

      {/* Recursos por categoria */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {categoryOrder.map((category) => {
            const items = grouped[category]
            if (!items?.length) return null

            const config = categoryConfig[category]
            const Icon = config.icon

            return (
              <div key={category}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${config.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-xl font-bold text-[#1C1A14]">{config.label}</h2>
                  <span className="text-sm text-[#A0906A]">({items.length})</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((resource) => (
                    <a
                      key={resource.id}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block"
                    >
                      <Card hover className="h-full">
                        <CardContent>
                          <div className="flex items-start justify-between gap-3 mb-2">
                            <h3 className="font-semibold text-[#1C1A14] text-sm leading-snug flex-1">
                              {resource.title}
                            </h3>
                            <ExternalLink className="w-3.5 h-3.5 text-[#B8860B] shrink-0 mt-0.5" />
                          </div>
                          <p className="text-xs text-[#7A6A4A] leading-relaxed mb-3">
                            {resource.description}
                          </p>
                          <div className="flex items-center gap-2">
                            <Badge
                              variant={resource.language === 'pt' ? 'gold' : 'neutral'}
                              className="text-xs"
                            >
                              {resource.language === 'pt'
                                ? '🇧🇷 Português'
                                : resource.language === 'en'
                                  ? '🇺🇸 Inglês'
                                  : '🇪🇸 Espanhol'}
                            </Badge>
                            <Badge variant={resource.isFree ? 'gold' : 'outline'} className="text-xs">
                              {resource.isFree ? 'Gratuito' : 'Pago'}
                            </Badge>
                          </div>
                        </CardContent>
                      </Card>
                    </a>
                  ))}
                </div>

                <Divider className="mt-10" />
              </div>
            )
          })}
        </div>
      </section>

      {/* Livros recomendados */}
      <section className="py-14 bg-[#1C1A14]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Leitura essencial"
            title="Livros fundamentais da TCC"
            description="Obras que todo estudante e profissional de saúde mental deveria conhecer."
            align="center"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: 'Terapia Cognitiva da Depressão',
                author: 'Aaron T. Beck et al.',
                year: '1979',
                note: 'O livro fundador da terapia cognitiva. Leitura obrigatória.',
              },
              {
                title: 'Razão e Emoção em Psicoterapia',
                author: 'Albert Ellis',
                year: '1962',
                note: 'Fundamentos da TREC, precursora da TCC moderna.',
              },
              {
                title: 'Terapia Comportamental Dialética',
                author: 'Marsha Linehan',
                year: '1993',
                note: 'Manual completo da DBT com técnicas e protocolos.',
              },
              {
                title: 'Mindfulness para a Depressão',
                author: 'Segal, Williams & Teasdale',
                year: '2002',
                note: 'MBCT: integração de mindfulness à terapia cognitiva.',
              },
              {
                title: 'Manual de Psicoterapia Cognitivo-Comportamental',
                author: 'Judith S. Beck',
                year: '2021',
                note: 'Guia prático e atualizado para terapeutas de todos os níveis.',
              },
              {
                title: 'Terapia de Aceitação e Compromisso (ACT)',
                author: 'Steven C. Hayes',
                year: '2004',
                note: 'Terceira onda: ACT com foco em valores e flexibilidade psicológica.',
              },
            ].map((book) => (
              <div
                key={book.title}
                className="bg-[#2A2214] rounded-xl p-4 border border-[#3D3320]"
              >
                <h3 className="font-semibold text-[#EDD98A] text-sm mb-1">{book.title}</h3>
                <p className="text-xs text-[#9A6F08]">
                  {book.author} · {book.year}
                </p>
                <p className="text-xs text-[#7A6A4A] mt-2 leading-relaxed">{book.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CVV */}
      <section className="py-10 bg-[#F8F6F0] border-y border-[#EDE9DC]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-lg font-bold text-[#1C1A14] mb-2">Em crise? Você não está sozinho.</h2>
          <p className="text-sm text-[#7A6A4A] mb-4">
            O Centro de Valorização da Vida (CVV) oferece apoio emocional gratuito 24 horas por dia.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://www.cvv.org.br"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-white px-5 py-2.5 rounded-lg font-medium text-sm hover:bg-[#B8860B] transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Acessar CVV online
            </a>
            <div className="inline-flex items-center gap-2 bg-white border border-[#D4AF37] text-[#B8860B] px-5 py-2.5 rounded-lg font-medium text-sm">
              📞 Ligue 188
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
