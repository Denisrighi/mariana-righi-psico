import Link from 'next/link'
import { Heart, Mail, MapPin, Linkedin } from 'lucide-react'
import { navigationItems } from '@/data/navigation'
import { Divider } from '@/components/ui/Divider'

export function Footer() {
  return (
    <footer className="bg-[#1C1A14] text-[#C0B594]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand / Psicóloga */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6914] flex items-center justify-center">
                <span className="text-white text-xs font-bold">Ψ</span>
              </div>
              <div>
                <span className="font-bold text-white text-sm block leading-none">Mariana Righi</span>
                <span className="text-[#9A6F08] text-xs">Psicóloga Clínica · CRP 06/148255</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-4">
              Especialista em Terapia Cognitivo-Comportamental. Atendimento a adolescentes e
              adultos online.
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-sm">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                Piracicaba, São Paulo
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <a
                  href="mailto:marymastandrea@gmail.com"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  marymastandrea@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Linkedin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <a
                  href="https://www.linkedin.com/in/mariana-silvello-mastandrea-righi-84bb2b20/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Navegação
            </h3>
            <ul className="space-y-2">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm hover:text-[#D4AF37] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Disclaimer */}
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm tracking-wide uppercase">
              Aviso Importante
            </h3>
            <p className="text-sm leading-relaxed">
              Este site tem caráter educativo e informativo. Não substitui consulta ou
              acompanhamento com profissional de saúde mental qualificado.
            </p>
            <p className="text-sm mt-3">
              Em caso de crise,{' '}
              <a
                href="https://www.cvv.org.br"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline"
              >
                acesse o CVV
              </a>{' '}
              ou ligue <strong className="text-white">188</strong>.
            </p>
          </div>
        </div>

        <Divider className="border-[#3D3320] my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A6A4A]">
          <p>© {new Date().getFullYear()} Mariana Silvello Mastandrea Righi · Desenvolvido por D.R.</p>
          <p className="flex items-center gap-1.5">
            Feito com <Heart className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37]" /> e evidências científicas
          </p>
        </div>
      </div>
    </footer>
  )
}
