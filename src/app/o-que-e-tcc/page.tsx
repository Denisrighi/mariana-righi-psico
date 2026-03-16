import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, CheckCircle, AlertCircle, BookOpen } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/Card'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { Badge } from '@/components/ui/Badge'
import { Divider } from '@/components/ui/Divider'
import { Button } from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'O que é TCC',
  description:
    'Entenda os fundamentos da Terapia Cognitivo-Comportamental, sua história, modelo teórico e para quais transtornos ela é indicada.',
}

const cognitiveDistortions = [
  {
    name: 'Pensamento Tudo-ou-Nada',
    description: 'Ver as situações em termos absolutos, sem meio-termo.',
    example: '"Se não fiz perfeito, falhei completamente."',
  },
  {
    name: 'Catastrofização',
    description: 'Exagerar a importância de eventos negativos.',
    example: '"Cometi um erro no trabalho, vou ser demitido."',
  },
  {
    name: 'Leitura Mental',
    description: 'Assumir o que os outros estão pensando sem evidências.',
    example: '"Ele não me cumprimentou, certamente está com raiva de mim."',
  },
  {
    name: 'Filtro Mental',
    description: 'Focar apenas nos aspectos negativos, ignorando os positivos.',
    example: '"Errei uma questão — toda a prova foi um desastre."',
  },
  {
    name: 'Rotulação',
    description: 'Atribuir rótulos negativos globais a si mesmo ou aos outros.',
    example: '"Sou um fracassado" em vez de "cometi um erro".',
  },
  {
    name: 'Personalização',
    description: 'Assumir responsabilidade por eventos externos sem base.',
    example: '"Meu chefe está de mau humor por minha causa."',
  },
  {
    name: 'Desqualificação do Positivo',
    description: 'Ignorar ou minimizar experiências positivas.',
    example: '"Só me elogiaram por educação, não porque fiz algo bom."',
  },
  {
    name: 'Afirmações "Devo"',
    description: 'Usar regras rígidas que geram culpa e pressão excessivas.',
    example: '"Eu devia ser capaz de lidar com isso sozinho."',
  },
]

const indications = [
  'Depressão maior e distimia',
  'Transtorno de ansiedade generalizada (TAG)',
  'Transtorno do pânico',
  'Fobia social e outras fobias específicas',
  'Transtorno obsessivo-compulsivo (TOC)',
  'Transtorno de estresse pós-traumático (TEPT)',
  'Transtornos alimentares (bulimia, anorexia)',
  'Insônia crônica',
  'Transtorno bipolar (adjunto à medicação)',
  'Dependência química',
  'Transtorno de personalidade borderline (DBT)',
  'Dor crônica e condições médicas',
]

const waveHistory = [
  {
    wave: '1ª Onda',
    period: 'Anos 1920–1960',
    title: 'Behaviorismo',
    description:
      'Pavlov, Watson e Skinner estabelecem a base científica da aprendizagem. A terapia comportamental foca em comportamentos observáveis e condicionamento.',
  },
  {
    wave: '2ª Onda',
    period: 'Anos 1960–1990',
    title: 'Revolução Cognitiva',
    description:
      'Aaron Beck e Albert Ellis introduzem os processos cognitivos na terapia. Os pensamentos passam a ser o alvo central da intervenção.',
  },
  {
    wave: '3ª Onda',
    period: 'Anos 1990–presente',
    title: 'Mindfulness e Aceitação',
    description:
      'DBT (Linehan), ACT (Hayes) e MBCT (Segal) integram aceitação, mindfulness e valores à abordagem cognitivo-comportamental.',
  },
]

export default function OQueETCCPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#FAFAF7] to-[#F5F3EC] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge className="mb-4">Fundamentos</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-[#1C1A14] leading-tight mb-6 max-w-3xl">
            O que é a Terapia Cognitivo-Comportamental?
          </h1>
          <p className="text-lg text-[#5C4E34] leading-relaxed max-w-2xl">
            A TCC é uma forma de psicoterapia estruturada, de tempo limitado e orientada a metas,
            que foca na relação entre pensamentos, emoções e comportamentos para promover mudanças
            duradouras na saúde mental.
          </p>
        </div>
      </section>

      {/* Definição */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-2xl font-bold text-[#1C1A14] mb-4">A premissa fundamental</h2>
              <p className="text-[#5C4E34] leading-relaxed mb-4">
                A TCC baseia-se no princípio de que nossos pensamentos — especialmente os automáticos
                e os padrões mais profundos chamados de crenças — influenciam diretamente como nos
                sentimos e como nos comportamos.
              </p>
              <p className="text-[#5C4E34] leading-relaxed mb-4">
                Diferente de abordagens que exploram o inconsciente, a TCC trabalha com o conteúdo
                consciente e acessível: o que você pensa aqui e agora, e como esse pensamento afeta
                sua vida.
              </p>
              <p className="text-[#5C4E34] leading-relaxed">
                O objetivo não é pensar positivamente de forma forçada, mas desenvolver uma perspectiva
                mais realista, flexível e funcional diante das situações.
              </p>
            </div>
            <Card className="border-[#D4AF37]">
              <CardContent>
                <h3 className="font-semibold text-[#1C1A14] mb-4 text-lg">
                  Características centrais da TCC
                </h3>
                <ul className="space-y-3">
                  {[
                    'Baseada em evidências científicas',
                    'Orientada a metas e ao presente',
                    'Tempo limitado (geralmente 12–20 sessões)',
                    'Colaborativa entre paciente e terapeuta',
                    'Inclui tarefas práticas entre as sessões',
                    'Ensina habilidades que o paciente mantém após o término',
                    'Adaptável a diferentes transtornos e populações',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-[#B8860B] mt-0.5 shrink-0" />
                      <span className="text-sm text-[#5C4E34]">{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Ondas históricas */}
      <section className="py-16 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="História"
            title="As três ondas da TCC"
            description="A abordagem cognitivo-comportamental evoluiu ao longo de décadas em três grandes movimentos."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {waveHistory.map((wave, i) => (
              <Card key={wave.wave} hover>
                <CardContent>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-7 h-7 rounded-full bg-[#D4AF37] text-white text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-xs font-semibold text-[#9A6F08] uppercase tracking-wide">
                      {wave.wave}
                    </span>
                  </div>
                  <p className="text-xs text-[#A0906A] mb-2">{wave.period}</p>
                  <h3 className="font-bold text-[#1C1A14] text-lg mb-2">{wave.title}</h3>
                  <p className="text-sm text-[#7A6A4A] leading-relaxed">{wave.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Distorções Cognitivas */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Conceito-chave"
            title="Distorções Cognitivas"
            description="Padrões sistemáticos de pensamento que distorcem a realidade e contribuem para o sofrimento emocional."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {cognitiveDistortions.map((distortion) => (
              <Card key={distortion.name} hover>
                <CardContent>
                  <div className="flex items-start gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-[#B8860B] shrink-0 mt-0.5" />
                    <h3 className="font-semibold text-[#1C1A14] text-sm">{distortion.name}</h3>
                  </div>
                  <p className="text-xs text-[#7A6A4A] leading-relaxed mb-2">
                    {distortion.description}
                  </p>
                  <p className="text-xs text-[#A0906A] italic border-l-2 border-[#EDD98A] pl-2">
                    {distortion.example}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Indicações */}
      <section className="py-16 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Eficácia comprovada"
            title="Para quais transtornos a TCC é indicada?"
            description="Diversas revisões sistemáticas e meta-análises confirmam a eficácia da TCC para múltiplas condições."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
            {indications.map((indication) => (
              <div
                key={indication}
                className="flex items-center gap-2 bg-white rounded-xl px-4 py-3 border border-[#EDE9DC]"
              >
                <CheckCircle className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="text-sm text-[#5C4E34]">{indication}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-[#A0906A] mt-6">
            Fonte: APA Division 12, NICE Guidelines, Cochrane Reviews
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Divider ornamental />
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-8">
            <div className="flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-[#B8860B]" />
              <p className="text-[#5C4E34] font-medium">
                Quer aprender as técnicas na prática?
              </p>
            </div>
            <Link href="/tecnicas">
              <Button>
                Ver técnicas da TCC <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
