import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail, MapPin, Linkedin, GraduationCap, Briefcase, ArrowRight, CheckCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Divider } from '@/components/ui/Divider'

export const metadata: Metadata = {
  title: 'Sobre Mim',
  description:
    'Conheça Mariana Silvello Mastandrea Righi, Psicóloga Clínica CRP 06/148255, especialista em TCC. Atendimento a adolescentes e adultos em Piracicaba-SP e online.',
}

const experiences = [
  {
    role: 'Psicóloga Clínica Autônoma',
    place: 'Consultório Particular',
    period: 'Março de 2022 – Presente',
    location: 'Piracicaba, SP',
    description:
      'Psicoterapeuta especialista em Terapia Cognitiva Comportamental. Atendimento voltado para adolescentes e adultos online.',
    current: true,
  },
  {
    role: 'Psicóloga Clínica',
    place: 'Âme Clínica de Psicologia e Psicanálise',
    period: 'Março de 2022 – Julho de 2023',
    location: 'Piracicaba, SP',
    description:
      'Psicóloga Clínica com enfoque em TCC. Atendimento a crianças, adolescentes e adultos durante período de pós-graduação em TCC.',
    current: false,
  },
  {
    role: 'Psicóloga Clínica',
    place: 'Psicologia Viva (Psyalive)',
    period: 'Junho de 2022 – Dezembro de 2022',
    location: 'Remoto',
    description:
      'Atendimento clínico com abordagem Cognitiva Comportamental em modalidade remota, para adolescentes e adultos.',
    current: false,
  },
]

const education = [
  {
    degree: 'Especialização em Psicologia',
    institution: 'Fernanda Landeiro',
    area: 'Terapia Cognitivo-Comportamental',
    highlight: true,
  },
  {
    degree: 'Psicologia',
    institution: 'Universidade Metodista de Piracicaba',
    area: 'Psicologia Clínica',
    highlight: false,
  },
  {
    degree: 'Pós-graduação – Mestrado Acadêmico',
    institution: 'Descomplica',
    area: 'Psicologia',
    highlight: false,
  },
]

const specialties = [
  'Ansiedade e Transtornos Ansiosos',
  'Depressão e Transtornos do Humor',
  'Fobias e Medos Específicos',
  'Estresse e Burnout',
  'Autoestima e Autoconhecimento',
  'Habilidades Sociais',
  'Dificuldades de Aprendizagem',
  'Desenvolvimento de Adolescentes',
]

export default function SobrePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FAFAF7] to-[#F5F3EC] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Avatar decorativo */}
            <div className="flex justify-center lg:justify-start order-1 lg:order-none">
              <div className="relative">
                <div className="w-64 h-64 rounded-full bg-gradient-to-br from-[#F5EDCA] via-[#EDD98A] to-[#C49A1E] flex items-center justify-center shadow-xl">
                  <span className="text-9xl font-bold text-white/70 select-none">M</span>
                </div>
                {/* Badge CRP */}
                <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#1C1A14] text-[#D4AF37] text-xs font-semibold px-4 py-2 rounded-full shadow-lg whitespace-nowrap border border-[#3D3320]">
                  CRP 06/148255
                </div>
              </div>
            </div>

            {/* Info principal */}
            <div>
              <Badge className="mb-4">Psicóloga Clínica</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-[#1C1A14] leading-tight mb-2">
                Mariana Silvello<br />Mastandrea Righi
              </h1>
              <p className="text-[#9A6F08] font-semibold text-lg mb-5">
                Especialista em Terapia Cognitivo-Comportamental
              </p>
              <p className="text-[#5C4E34] leading-relaxed mb-4">
                Psicóloga Clínica e Pedagoga com mais de 4 anos de experiência em atendimento
                clínico. Meu trabalho é guiado pela TCC — uma abordagem estruturada, humanizada
                e profundamente embasada em ciência.
              </p>
              <p className="text-[#5C4E34] leading-relaxed mb-6">
                Acredito que cada pessoa carrega consigo a capacidade de transformação. Meu papel
                é oferecer as ferramentas certas para que essa mudança aconteça de forma
                consciente e duradoura.
              </p>

              {/* Contatos */}
              <div className="flex flex-col gap-2 mb-6">
                <a
                  href="mailto:marymastandrea@gmail.com"
                  className="flex items-center gap-2 text-sm text-[#5C4E34] hover:text-[#B8860B] transition-colors group"
                >
                  <Mail className="w-4 h-4 text-[#D4AF37] group-hover:text-[#B8860B]" />
                  marymastandrea@gmail.com
                </a>
                <div className="flex items-center gap-2 text-sm text-[#5C4E34]">
                  <MapPin className="w-4 h-4 text-[#D4AF37]" />
                  Piracicaba, São Paulo · Online
                </div>
                <a
                  href="https://www.linkedin.com/in/mariana-silvello-mastandrea-righi-84bb2b20/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-[#5C4E34] hover:text-[#B8860B] transition-colors group"
                >
                  <Linkedin className="w-4 h-4 text-[#D4AF37] group-hover:text-[#B8860B]" />
                  LinkedIn
                </a>
              </div>

              <a href="mailto:marymastandrea@gmail.com">
                <Button size="lg">
                  Agendar consulta <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Especialidades */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Áreas de atuação"
            title="Como posso te ajudar"
            description="Atendo adolescentes e adultos que enfrentam desafios emocionais e comportamentais, com foco em resultados práticos e duradouros."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
            {specialties.map((specialty) => (
              <div
                key={specialty}
                className="flex items-center gap-2 bg-[#FBF7E8] rounded-xl px-4 py-3 border border-[#EDD98A]"
              >
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-sm text-[#5C4E34] font-medium">{specialty}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modalidade */}
      <section className="py-16 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Atendimento"
            title="Modalidade de consulta"
          />
          <div className="max-w-sm mx-auto">
            <Card className="border-[#D4AF37]">
              <CardContent>
                <div className="w-10 h-10 rounded-xl bg-[#FBF7E8] flex items-center justify-center mb-4">
                  <Mail className="w-5 h-5 text-[#B8860B]" />
                </div>
                <h3 className="font-bold text-[#1C1A14] text-lg mb-2">Online</h3>
                <p className="text-sm text-[#7A6A4A] leading-relaxed">
                  Atendimento online para todo o Brasil. Mesma qualidade terapêutica com a
                  praticidade de acessar de qualquer lugar, com segurança e sigilo.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Formação */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Formação acadêmica" title="Educação e qualificações" />

          <div className="space-y-4">
            {education.map((edu) => (
              <Card key={edu.degree} className={edu.highlight ? 'border-[#D4AF37]' : ''}>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#FBF7E8] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-5 h-5 text-[#B8860B]" />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-[#1C1A14]">{edu.degree}</h3>
                        {edu.highlight && <Badge variant="gold" className="text-xs">Principal</Badge>}
                      </div>
                      <p className="text-sm text-[#9A6F08] font-medium">{edu.institution}</p>
                      <p className="text-sm text-[#7A6A4A] mt-0.5">{edu.area}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experiências */}
      <section className="py-16 bg-[#F8F6F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Trajetória profissional" title="Experiências" />

          <div className="space-y-4">
            {experiences.map((exp) => (
              <Card key={exp.role + exp.place} className={exp.current ? 'border-[#D4AF37]' : ''}>
                <CardContent>
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#FBF7E8] flex items-center justify-center shrink-0">
                      <Briefcase className="w-5 h-5 text-[#B8860B]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-semibold text-[#1C1A14]">{exp.role}</h3>
                        {exp.current && (
                          <span className="text-xs bg-[#D4AF37] text-white px-2 py-0.5 rounded-full font-medium">
                            Atual
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#9A6F08] font-medium">{exp.place}</p>
                      <p className="text-xs text-[#A0906A] mt-0.5">
                        {exp.period} · {exp.location}
                      </p>
                      <p className="text-sm text-[#7A6A4A] mt-2 leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Contato */}
      <section className="py-20 bg-gradient-to-br from-[#1C1A14] to-[#3D3320]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Divider ornamental className="mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Vamos começar sua jornada?
          </h2>
          <p className="text-[#C0B594] text-lg mb-8 leading-relaxed">
            O primeiro passo pode ser o mais difícil. Entre em contato para agendarmos
            uma conversa inicial sem compromisso.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="mailto:marymastandrea@gmail.com">
              <Button size="lg">
                <Mail className="w-4 h-4 mr-2" /> marymastandrea@gmail.com
              </Button>
            </a>
            <Link href="/o-que-e-tcc">
              <Button
                variant="outline"
                size="lg"
                className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                Conhecer a TCC <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
