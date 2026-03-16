import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ChevronRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Divider } from '@/components/ui/Divider'
import { Button } from '@/components/ui/Button'
import { therapists } from '@/data/therapists'

export const metadata: Metadata = {
  title: 'Pioneiros',
  description:
    'Conheça os pesquisadores e terapeutas que moldaram a TCC: Aaron Beck, Albert Ellis, B. F. Skinner, Marsha Linehan e mais.',
}

export default function PioneirosPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FAFAF7] to-[#F5F3EC] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4">Pioneiros</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1C1A14] leading-tight mb-6 max-w-3xl">
            Os Pioneiros da TCC
          </h1>
          <p className="text-lg text-[#5C4E34] leading-relaxed max-w-2xl">
            A Terapia Cognitivo-Comportamental foi moldada por pesquisadores e clínicos
            visionários ao longo do século XX. Conheça as mentes que transformaram a psicoterapia
            moderna.
          </p>
        </div>
      </section>

      {/* Linha do tempo ornamental */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Contribuições históricas"
            title="Quem construiu a TCC"
          />

          <div className="space-y-8">
            {therapists.map((therapist, idx) => (
              <div key={therapist.name} className="relative">
                {/* Linha vertical */}
                {idx < therapists.length - 1 && (
                  <div
                    aria-hidden
                    className="absolute left-5 top-14 w-px h-full bg-gradient-to-b from-[#D4AF37] to-transparent"
                  />
                )}

                <Card hover>
                  <CardContent>
                    <div className="flex items-start gap-4">
                      {/* Avatar */}
                      <div className="shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6914] flex items-center justify-center shadow-sm">
                        <span className="text-white font-bold text-sm">
                          {therapist.name.charAt(0)}
                        </span>
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h2 className="font-bold text-[#1C1A14] text-xl">{therapist.name}</h2>
                          <span className="text-xs text-[#A0906A]">{therapist.period}</span>
                        </div>
                        <Badge variant="outline" className="mb-3 text-xs">
                          {therapist.approach}
                        </Badge>
                        <p className="text-sm text-[#5C4E34] leading-relaxed mb-4">
                          {therapist.description}
                        </p>

                        <Divider className="mb-4" />

                        <h3 className="text-xs font-semibold text-[#9A6F08] uppercase tracking-wide mb-3">
                          Principais contribuições
                        </h3>
                        <ul className="space-y-1.5">
                          {therapist.contributions.map((contribution) => (
                            <li key={contribution} className="flex items-start gap-2">
                              <ChevronRight className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                              <span className="text-sm text-[#7A6A4A]">{contribution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curiosidade */}
      <section className="py-14 bg-[#1C1A14]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Divider ornamental className="mb-8" />
          <blockquote className="text-xl md:text-2xl text-[#EDD98A] font-serif italic leading-relaxed mb-4">
            &quot;Não são as coisas que perturbam os homens, mas as opiniões que eles têm das coisas.&quot;
          </blockquote>
          <p className="text-[#9A6F08] text-sm font-medium">
            — Epicteto (55–135 d.C.) · Filósofo estoico que influenciou Albert Ellis e a TCC
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="text-[#5C4E34] font-medium text-center sm:text-left">
              Explore os recursos científicos para aprofundar seus estudos.
            </p>
            <Link href="/recursos">
              <Button>
                Ver recursos <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
