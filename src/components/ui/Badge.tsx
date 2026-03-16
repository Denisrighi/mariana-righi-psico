import { cn } from '@/lib/utils/cn'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'gold' | 'neutral' | 'outline'
  className?: string
}

export function Badge({ children, variant = 'gold', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-[#F5EDCA] text-[#7A5406]': variant === 'gold',
          'bg-[#EDE9DC] text-[#5C4E34]': variant === 'neutral',
          'border border-[#D4AF37] text-[#B8860B] bg-transparent': variant === 'outline',
        },
        className,
      )}
    >
      {children}
    </span>
  )
}
