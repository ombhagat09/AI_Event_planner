// src/components/ui/Badge.jsx
/**
 * Shared Badge / Chip primitive
 *
 * variant: 'emerald' | 'sky' | 'amber' | 'violet' | 'red' | 'slate'
 * dot:     boolean — show a coloured leading dot
 * pulse:   boolean — animate the dot
 */
const scheme = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  sky:     'bg-sky-50     text-sky-700     border-sky-200',
  amber:   'bg-amber-50   text-amber-700   border-amber-200',
  violet:  'bg-violet-50  text-violet-700  border-violet-200',
  red:     'bg-red-50     text-red-600     border-red-100',
  slate:   'bg-slate-50   text-slate-500   border-slate-200',
}

const dotColor = {
  emerald: 'bg-emerald-500',
  sky:     'bg-sky-500',
  amber:   'bg-amber-500',
  violet:  'bg-violet-500',
  red:     'bg-red-500',
  slate:   'bg-slate-400',
}

export default function Badge({
  children,
  variant = 'emerald',
  dot = false,
  pulse = false,
  className = '',
}) {
  const s = scheme[variant] ?? scheme.slate
  const d = dotColor[variant] ?? dotColor.slate

  return (
    <span
      className={[
        'inline-flex items-center gap-1.5',
        'text-[10px] font-semibold leading-none',
        'px-2 py-1 rounded-full border',
        s, className,
      ].join(' ')}
    >
      {dot && (
        <span
          className={['w-1.5 h-1.5 rounded-full flex-shrink-0', d, pulse ? 'pulse-dot' : ''].join(' ')}
        />
      )}
      {children}
    </span>
  )
}
