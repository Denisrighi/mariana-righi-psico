import { cn } from '@/lib/utils/cn'
import type { ButtonHTMLAttributes } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  asChild?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
        {
          'bg-[#D4AF37] text-white hover:bg-[#B8860B] focus-visible:ring-[#D4AF37] shadow-sm hover:shadow-md':
            variant === 'primary',
          'bg-[#F5F3EC] text-[#7A5406] hover:bg-[#EDD98A] focus-visible:ring-[#D4AF37]':
            variant === 'secondary',
          'border-2 border-[#D4AF37] text-[#B8860B] hover:bg-[#FBF7E8] focus-visible:ring-[#D4AF37] bg-transparent':
            variant === 'outline',
          'text-[#B8860B] hover:bg-[#FBF7E8] focus-visible:ring-[#D4AF37] bg-transparent':
            variant === 'ghost',
        },
        {
          'h-8 px-3 text-sm rounded-md': size === 'sm',
          'h-10 px-5 text-sm rounded-lg': size === 'md',
          'h-12 px-8 text-base rounded-xl': size === 'lg',
        },
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
