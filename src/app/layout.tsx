import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: {
    default: 'Mariana Righi – Psicóloga Clínica | TCC em Piracicaba',
    template: '%s | Mariana Righi Psicóloga',
  },
  description:
    'Mariana Silvello Mastandrea Righi – Psicóloga Clínica CRP 06/148255, especialista em Terapia Cognitivo-Comportamental. Atendimento a adolescentes e adultos em Piracicaba-SP e online.',
  keywords: [
    'psicóloga Piracicaba',
    'TCC Piracicaba',
    'terapia cognitivo-comportamental',
    'Mariana Righi psicóloga',
    'psicoterapia online',
    'ansiedade',
    'depressão',
    'saúde mental',
    'CRP 06/148255',
  ],
  openGraph: {
    title: 'Mariana Righi – Psicóloga Clínica | TCC em Piracicaba',
    description:
      'Psicóloga Clínica especialista em TCC. Atendimento online.',
    type: 'website',
    locale: 'pt_BR',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <Navbar />
        <main className="min-h-[calc(100vh-64px)]">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
