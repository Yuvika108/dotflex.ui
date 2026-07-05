import { ReactNode } from 'react'

type BadgeVariant = 'violet' | 'green' | 'yellow' | 'red' | 'blue' | 'system'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const colors: Record<BadgeVariant, string> = {
  violet: 'bg-brand-sky/20 text-sky-300 border-brand-sky/30',
  system: 'bg-glass-surface text-brand-sky border-white/10 backdrop-blur-md',
  green: 'bg-green-500/20 text-green-300 border-green-500/30',
  yellow: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
  red: 'bg-red-500/20 text-red-300 border-red-500/30',
  blue: 'bg-brand-action/20 text-blue-300 border-brand-action/30',
}

export function Badge({ children, variant = 'violet', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[0.585rem] font-medium border ${colors[variant]} ${className}`}>
      {children}
    </span>
  )
}
