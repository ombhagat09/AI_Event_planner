// src/components/ui/Card.jsx
import { motion } from 'framer-motion'

/**
 * Shared Card surface
 *
 * variant: 'default' | 'ai' | 'flat'
 * hover:   boolean — enable lift-on-hover
 * accent:  'emerald' | 'sky' | 'violet' | 'amber' | null
 *           When set, renders a 4px left border strip in that colour.
 */
const variants = {
  default: 'bg-white border border-slate-100',
  ai:      'bg-[#ecfdf5] border border-emerald-100',
  flat:    'bg-slate-50  border border-slate-100',
}

const accentColors = {
  emerald: 'bg-emerald-500',
  sky:     'bg-sky-500',
  violet:  'bg-violet-500',
  amber:   'bg-amber-400',
}

const BASE_SHADOW = '0 1px 3px 0 rgb(0 0 0 / .04), 0 1px 2px -1px rgb(0 0 0 / .04)'
const HOVER_SHADOW = '0 6px 24px 0 rgb(16 185 129 / .09), 0 2px 6px 0 rgb(0 0 0 / .05)'

export default function Card({
  children,
  variant = 'default',
  hover = false,
  accent = null,
  className = '',
  style = {},
  ...rest
}) {
  const base = variants[variant] ?? variants.default
  const accentCls = accent ? accentColors[accent] : null

  const Wrapper = hover ? motion.div : 'div'
  const motionProps = hover
    ? {
        whileHover: { y: -2, boxShadow: HOVER_SHADOW },
        transition: { duration: 0.18 },
      }
    : {}

  return (
    <Wrapper
      className={[
        'rounded-2xl overflow-hidden relative',
        base, className,
      ].join(' ')}
      style={{ boxShadow: BASE_SHADOW, ...style }}
      {...motionProps}
      {...rest}
    >
      {accentCls && (
        <div className={`absolute left-0 top-0 bottom-0 w-1 ${accentCls}`} />
      )}
      {children}
    </Wrapper>
  )
}
