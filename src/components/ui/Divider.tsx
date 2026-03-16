import { cn } from '@/lib/utils/cn'

interface DividerProps {
  className?: string
  ornamental?: boolean
}

export function Divider({ className, ornamental = false }: DividerProps) {
  if (ornamental) {
    return (
      <div className={cn('flex items-center gap-4 my-8', className)}>
        <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[#D4AF37]" />
        <div className="text-[#D4AF37] text-lg">✦</div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[#D4AF37]" />
      </div>
    )
  }

  return <hr className={cn('border-[#EDE9DC]', className)} />
}
