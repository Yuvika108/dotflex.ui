import { InputHTMLAttributes, forwardRef, ReactNode } from 'react'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  icon?: ReactNode
}
export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = '', ...rest }, ref) => (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-[0.6825rem] font-medium text-white/70">{label}</label>}
      <div className="relative">
        {icon && <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40">{icon}</span>}
        <input
          ref={ref}
          className={`
            w-full rounded-xl px-4 py-3 bg-white/5 text-white placeholder-white/30
            border border-white/10 focus:border-brand-sky focus:ring-2 focus:ring-brand-sky/20
            outline-none transition-all duration-200
            ${icon ? 'pl-10' : ''} ${error ? 'border-red-500' : ''} ${className}
          `}
          {...rest}
        />
      </div>
      {error && <p className="text-[0.7605rem] text-red-400">{error}</p>}
    </div>
  )
)
Input.displayName = 'Input'
