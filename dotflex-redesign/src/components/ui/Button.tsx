import { ReactNode, ButtonHTMLAttributes } from 'react'
import { motion } from 'framer-motion'

type Variant = 'primary' | 'secondary' | 'ghost' | 'trace' | 'outline'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant
  size?: Size
  children: ReactNode
  loading?: boolean
}

export function Button({ variant = 'primary', size = 'md', children, loading, className = '', ...rest }: ButtonProps) {
  const classes = {
    primary: 'btn-primary',
    secondary: 'btn-ghost',
    ghost: 'text-zinc-200 hover:text-white transition-colors duration-200',
    outline: 'border border-[rgba(255,255,255,0.15)] text-zinc-300 hover:text-white hover:border-white hover:bg-[rgba(255,255,255,0.03)] transition-all duration-300',
    trace: 'relative bg-gradient-to-r from-brand-sky/20 to-brand-cyan/20 border border-brand-sky/30 text-white hover:border-brand-cyan hover:from-brand-sky/30 hover:to-brand-cyan/30 transition-all duration-300',
  }

  const sizeClasses = {
    sm: 'px-4 py-2 text-[0.45rem] rounded-lg',
    md: 'px-6 py-2.5 text-[0.525rem] rounded-lg',
    lg: 'px-8 py-3.5 text-[0.6rem] rounded-xl',
  }

  const paddingClass = variant === 'ghost' ? '' : sizeClasses[size]

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${classes[variant]} ${paddingClass} inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${className}`}
      disabled={loading}
      {...rest}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        )}
        {children}
      </span>
    </motion.button>
  )
}
