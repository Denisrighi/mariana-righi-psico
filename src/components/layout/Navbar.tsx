'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { navigationItems } from '@/data/navigation'

export function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-[#EDE9DC] shadow-sm">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group"
            onClick={() => setIsOpen(false)}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#8B6914] flex items-center justify-center shadow-sm">
              <span className="text-white text-xs font-bold">Ψ</span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-[#1C1A14] text-sm leading-none block">Mariana Righi</span>
              <span className="text-[#9A6F08] text-xs leading-none">Psicóloga Clínica · TCC</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-1">
            {navigationItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200',
                    pathname === item.href
                      ? 'text-[#B8860B] bg-[#FBF7E8]'
                      : 'text-[#5C4E34] hover:text-[#B8860B] hover:bg-[#FBF7E8]',
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg text-[#5C4E34] hover:bg-[#FBF7E8] transition-colors"
            aria-label="Abrir menu"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-3 border-t border-[#EDE9DC]">
            <ul className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      'flex flex-col px-3 py-2.5 rounded-lg transition-all duration-200',
                      pathname === item.href
                        ? 'text-[#B8860B] bg-[#FBF7E8]'
                        : 'text-[#5C4E34] hover:text-[#B8860B] hover:bg-[#FBF7E8]',
                    )}
                  >
                    <span className="text-sm font-medium">{item.label}</span>
                    {item.description && (
                      <span className="text-xs text-[#A0906A] mt-0.5">{item.description}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  )
}
