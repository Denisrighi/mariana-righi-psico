import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Divider } from '@/components/ui/Divider'
import { techniques } from '@/data/techniques'
import type { TechniqueCategory } from '@/domain/types'

export const metadata: Metadata = {
  title: 'Técnicas',
  description:
    'Conheça as principais técnicas da TCC: reestruturação cognitiva, exposição gradual, ativação comportamental, mindfulness e mais.',
}

const categoryLabels: Record<TechniqueCategory, string> = {
  cognitive: 'Cognitiva',
  behavioral: 'Comportamental',
  mindfulness: 'Mindfulness',
  exposure: 'Exposição',
  relaxation: 'Relaxamento',
}

const categoryColors: Record<TechniqueCategory, string> = {
  cognitive: 'bg-[#FBF7E8] text-[#7A5406]',
  behavioral: 'bg-[#EDE9DC] text-[#5C4E34]',
  mindfulness: 'bg-[#F0F4F0] text-[#3A5A3A]',
  exposure: 'bg-[#F5EAE8] text-[#5A2A2A]',
  relaxation: 'bg-[#EAF0F5] text-[#2A3A5A]',
}

export default function TecnicasPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FAFAF7] to-[#F5F3EC] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4">Técnicas Terapêuticas</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1C1A14] leading-tight mb-6 max-w-3xl">
            Técnicas da TCC
          </h1>
          <p className="text-lg text-[#5C4E34] leading-relaxed max-w-2xl">
            A TCC utiliza um conjunto diversificado de técnicas práticas, cada uma desenvolvida para
            abordar aspectos específicos dos transtornos psicológicos. Conheça as principais
            ferramentas terapêuticas abaixo.
          </p>
        </div>
      </section>

      {/* Lista de Técnicas */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {techniques.map((technique, idx) => (
              <Card key={technique.id} hover>
                <CardContent>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-white text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h2 className="font-bold text-[#1C1A14] text-lg">{technique.name}</h2>
                    </div>
                    <span
                      className={`text-xs font-medium px-2.5 py-0.5 rounded-full shrink-0 ${categoryColors[technique.category]}`}
                    >
                      {categoryLabels[technique.category]}
                    </span>
                  </div>

                  <p className="text-sm text-[#5C4E34] leading-relaxed mb-4">
                    {technique.fullDescription}
                  </p>

                  <Divider className="my-4" />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-xs font-semibold text-[#9A6F08] uppercase tracking-wide mb-2">
                        Passo a passo
                      </h3>
                      <ol className="space-y-1">
                        {technique.steps.map((step, i) => (
                          <li key={i} className="text-xs text-[#7A6A4A] flex gap-1.5">
                            <span className="text-[#B8860B] font-bold shrink-0">{i + 1}.</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    <div>
                      <h3 className="text-xs font-semibold text-[#9A6F08] uppercase tracking-wide mb-2">
                        Indicações
                      </h3>
                      <ul className="space-y-1">
                        {technique.indications.map((ind) => (
                          <li key={ind} className="flex items-center gap-1.5">
                            <ChevronRight className="w-3 h-3 text-[#D4AF37] shrink-0" />
                            <span className="text-xs text-[#7A6A4A]">{ind}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4">
                    <h3 className="text-xs font-semibold text-[#9A6F08] uppercase tracking-wide mb-2">
                      Benefícios
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {technique.benefits.map((benefit) => (
                        <span
                          key={benefit}
                          className="text-xs bg-[#FBF7E8] text-[#7A5406] px-2 py-0.5 rounded-full border border-[#EDD98A]"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Divider ornamental />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-8">
            <p className="text-[#5C4E34] font-medium text-center sm:text-left">
              Quer conhecer os pesquisadores que desenvolveram essas técnicas?
            </p>
            <Link href="/pioneiros">
              <Button>
                Ver Pioneiros da TCC <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
