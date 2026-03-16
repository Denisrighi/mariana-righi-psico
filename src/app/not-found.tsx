import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Divider } from '@/components/ui/Divider'

export default function NotFound() {
  return (
    <section className="flex items-center justify-center min-h-[60vh] bg-[#FAFAF7]">
      <div className="max-w-md mx-auto px-4 text-center">
        <p className="text-7xl font-bold text-[#D4AF37] mb-2">404</p>
        <Divider ornamental />
        <h1 className="text-2xl font-bold text-[#1C1A14] mt-4 mb-2">Página não encontrada</h1>
        <p className="text-[#7A6A4A] text-sm mb-8 leading-relaxed">
          A página que você está procurando não existe ou foi movida. Que tal explorar nosso
          conteúdo sobre TCC?
        </p>
        <Link href="/">
          <Button size="lg">Voltar ao início</Button>
        </Link>
      </div>
    </section>
  )
}
