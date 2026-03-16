import Link from 'next/link'
import { ArrowRight, Brain, Heart, BookOpen, Users, FlaskConical, Lightbulb, Mail, MapPin, Linkedin } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Divider } from '@/components/ui/Divider'
import { faqItems } from '@/data/faq'

const features = [
  {
    icon: Brain,
    title: 'Fundamentos Cognitivos',
    description:
      'Entenda como pensamentos automáticos, crenças intermediárias e nucleares influenciam nossas emoções e comportamentos.',
    href: '/o-que-e-tcc',
  },
  {
    icon: FlaskConical,
    title: 'Baseada em Evidências',
    description:
      'A TCC é uma das abordagens psicoterapêuticas com maior respaldo científico, validada em milhares de estudos clínicos.',
    href: '/o-que-e-tcc',
  },
  {
    icon: Heart,
    title: 'Técnicas Práticas',
    description:
      'Ferramentas concretas como reestruturação cognitiva, exposição gradual e ativação comportamental para uso no dia a dia.',
    href: '/tecnicas',
  },
  {
    icon: Users,
    title: 'Pioneiros da TCC',
    description:
      'Conheça Aaron Beck, Albert Ellis, Marsha Linehan e outros pesquisadores que moldaram a psicoterapia moderna.',
    href: '/pioneiros',
  },
  {
    icon: BookOpen,
    title: 'Recursos Científicos',
    description:
      'Acervo de links, publicações, organizações e ferramentas para aprofundar seu conhecimento em TCC.',
    href: '/recursos',
  },
  {
    icon: Lightbulb,
    title: 'Psicoeducação',
    description:
      'Aprender sobre saúde mental é o primeiro passo. Aqui você encontra conteúdo acessível e rigoroso.',
    href: '/o-que-e-tcc',
  },
]

const stats = [
  { value: '60+', label: 'anos de pesquisa' },
  { value: '500+', label: 'ensaios clínicos' },
  { value: '12', label: 'transtornos com eficácia comprovada' },
  { value: '80%', label: 'taxa de melhora em depressão leve a moderada' },
]

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FAFAF7] via-[#F5F3EC] to-[#FBF7E8] py-20 md:py-32">
        <div
          aria-hidden
          className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #D4AF37 0%, transparent 70%)' }}
        />
        <div
          aria-hidden
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-5 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #B8860B 0%, transparent 70%)' }}
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold tracking-widest uppercase text-[#B8860B] mb-4">
              Terapia Cognitivo-Comportamental
            </p>
            <h1 className="text-4xl md:text-6xl font-bold text-[#1C1A14] leading-tight mb-6">
              Transforme sua{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#8B6914]">
                forma de pensar
              </span>
              {', '}
              transforme sua vida
            </h1>
            <p className="text-lg md:text-xl text-[#5C4E34] leading-relaxed mb-8 max-w-2xl">
              A TCC é uma das abordagens psicoterapêuticas mais eficazes do mundo. Aprenda seus
              fundamentos, técnicas e descubra como ela pode ajudar no tratamento da ansiedade,
              depressão e outros transtornos.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/o-que-e-tcc">
                <Button size="lg">
                  Começar a aprender
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/tecnicas">
                <Button variant="outline" size="lg">
                  Ver técnicas
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#1C1A14] py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-[#D4AF37]">{stat.value}</p>
                <p className="text-sm text-[#C0B594] mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modelo Cognitivo SPE */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="O Modelo Cognitivo"
            title="Como a TCC entende o sofrimento"
            description="A TCC parte de um pressuposto central: não são os eventos que determinam como nos sentimos, mas a forma como os interpretamos."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {[
              {
                letter: 'S',
                label: 'Situação',
                text: 'Um evento externo ou interno que desencadeia o processo cognitivo.',
                example: 'Ex: Ser ignorado por um colega no trabalho',
                highlight: false,
              },
              {
                letter: 'P',
                label: 'Pensamento',
                text: 'A interpretação automática que fazemos da situação — muitas vezes distorcida.',
                example: '"Ele me odeia, sou chato demais"',
                highlight: true,
              },
              {
                letter: 'E',
                label: 'Emoção / Comportamento',
                text: 'A resposta emocional e as ações que decorrem do pensamento.',
                example: 'Ex: Tristeza, isolamento, evitação social',
                highlight: false,
              },
            ].map((item) => (
              <Card key={item.letter} className={`text-center ${item.highlight ? 'border-[#D4AF37] shadow-md' : 'border-[#EDD98A]'}`}>
                <CardContent>
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 border-2 ${item.highlight ? 'bg-[#F5EDCA] border-[#B8860B]' : 'bg-[#FBF7E8] border-[#D4AF37]'}`}
                  >
                    <span className={`text-xl font-bold ${item.highlight ? 'text-[#8B6914]' : 'text-[#B8860B]'}`}>
                      {item.letter}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#1C1A14] text-lg mb-2">{item.label}</h3>
                  <p className="text-sm text-[#7A6A4A]">{item.text}</p>
                  <p className="text-xs text-[#A0906A] mt-3 italic">{item.example}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-[#9A6F08] mt-8 font-medium">
            A TCC atua no pensamento para modificar a emoção e o comportamento
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="O que você encontra aqui"
            title="Conteúdo educativo completo"
            description="De fundamentos teóricos a técnicas práticas, explore tudo sobre a Terapia Cognitivo-Comportamental."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link key={feature.title} href={feature.href}>
                <Card hover className="h-full">
                  <CardHeader>
                    <div className="w-10 h-10 rounded-xl bg-[#FBF7E8] flex items-center justify-center mb-3">
                      <feature.icon className="w-5 h-5 text-[#B8860B]" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                    <p className="text-xs text-[#B8860B] font-medium mt-4 flex items-center gap-1">
                      Saiba mais <ArrowRight className="w-3 h-3" />
                    </p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre a Psicóloga */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Avatar / inicial decorativa */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div className="w-56 h-56 rounded-full bg-gradient-to-br from-[#F5EDCA] via-[#EDD98A] to-[#C49A1E] flex items-center justify-center shadow-lg">
                  <span className="text-8xl font-bold text-white/80 select-none">M</span>
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow whitespace-nowrap">
                  CRP 06/148255
                </div>
              </div>
            </div>

            {/* Texto */}
            <div>
              <p className="text-sm font-semibold tracking-widest uppercase text-[#B8860B] mb-3">
                Quem está por trás deste espaço
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#1C1A14] mb-2 leading-tight">
                Mariana Silvello<br />Mastandrea Righi
              </h2>
              <p className="text-[#9A6F08] font-medium mb-5">
                Psicóloga Clínica · Pedagoga · Especialista em TCC
              </p>
              <p className="text-[#5C4E34] leading-relaxed mb-4">
                Trabalhei como Psicóloga Clínica com enfoque na abordagem Cognitivo-Comportamental,
                atendendo adolescentes e adultos de forma presencial em Piracicaba-SP e online.
              </p>
              <p className="text-[#5C4E34] leading-relaxed mb-6">
                Minha formação em Psicologia pela Universidade Metodista de Piracicaba se
                complementa com a graduação em Pedagogia — o que enriquece meu olhar clínico,
                especialmente nos casos que envolvem aprendizagem e desenvolvimento.
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {['TCC', 'Adolescentes', 'Adultos', 'Online', 'Piracicaba-SP'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="text-xs bg-[#FBF7E8] text-[#7A5406] border border-[#EDD98A] px-3 py-1 rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ),
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link href="/sobre">
                  <Button size="md">
                    Saiba mais sobre mim <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </Link>
                <a href="mailto:marymastandrea@gmail.com">
                  <Button variant="outline" size="md">
                    <Mail className="w-4 h-4 mr-2" /> Entrar em contato
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-[#F8F6F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="Perguntas frequentes" title="Dúvidas sobre a TCC" />

          <div className="space-y-4">
            {faqItems.map((item) => (
              <Card key={item.question}>
                <CardContent>
                  <h3 className="font-semibold text-[#1C1A14] mb-2">{item.question}</h3>
                  <p className="text-sm text-[#7A6A4A] leading-relaxed">{item.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#1C1A14] to-[#3D3320]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Divider ornamental className="mb-8" />
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Pronto para explorar a TCC?
          </h2>
          <p className="text-[#C0B594] text-lg mb-8">
            Acesse nosso guia completo sobre fundamentos, técnicas e recursos científicos.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/o-que-e-tcc">
              <Button size="lg">
                Explorar fundamentos
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link href="/recursos">
              <Button
                variant="outline"
                size="lg"
                className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37]/10"
              >
                Ver recursos
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
