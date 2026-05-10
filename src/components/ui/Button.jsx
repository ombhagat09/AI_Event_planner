// src/components/ui/Button.jsx
import { motion } from 'framer-motion'

/**
 * Shared Button primitive
 *
 * variant: 'primary' | 'secondary' | 'ghost' | 'danger'
 * size:    'sm' | 'md' | 'lg'
 */
const variants = {
  primary: [
    'bg-emerald-500 text-white',
    'hover:bg-emerald-600',
    'shadow-sm shadow-emerald-200/60',
    'focus-visible:ring-emerald-400',
  ],
  secondary: [
    'bg-white text-slate-700 border border-slate-200',
    'hover:bg-slate-50 hover:border-slate-300',
    'focus-visible:ring-slate-300',
  ],
  ghost: [
    'bg-transparent text-slate-600',
    'hover:bg-slate-100 hover:text-slate-800',
    'focus-visible:ring-slate-300',
  ],
  danger: [
    'bg-red-50 text-red-600 border border-red-100',
    'hover:bg-red-100 hover:border-red-200',
    'focus-visible:ring-red-300',
  ],
}

const sizes = {
  sm: 'text-xs px-3 py-1.5 gap-1.5 rounded-lg',
  md: 'text-sm px-4 py-2   gap-2   rounded-xl',
  lg: 'text-sm px-5 py-2.5 gap-2   rounded-xl font-semibold',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconRight: IconRight,
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...rest
}) {
  const v = variants[variant] ?? variants.primary
  const s = sizes[size] ?? sizes.md

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.015 }}
      whileTap={disabled  ? {} : { scale: 0.97 }}
      className={[
        'inline-flex items-center justify-center font-medium',
        'transition-all duration-150',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-1',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        ...v, s, className,
      ].join(' ')}
      {...rest}
    >
      {Icon      && <Icon      size={size === 'lg' ? 16 : 14} strokeWidth={2.2} />}
      {children}
      {IconRight && <IconRight size={size === 'lg' ? 16 : 14} strokeWidth={2.2} />}
    </motion.button>
  )
}
