// src/components/ui/StatPill.jsx
/**
 * Small floating stat tile used in HeroSection
 *
 * color: 'emerald' | 'sky' | 'violet'
 */
const scheme = {
  emerald: { bg: 'bg-emerald-50', border: 'border-emerald-100', icon: 'text-emerald-600', num: 'text-emerald-700' },
  sky:     { bg: 'bg-sky-50',     border: 'border-sky-100',     icon: 'text-sky-500',     num: 'text-sky-700'     },
  violet:  { bg: 'bg-violet-50',  border: 'border-violet-100',  icon: 'text-violet-500',  num: 'text-violet-700'  },
}

export default function StatPill({ icon: Icon, value, label, color = 'emerald', floatClass = '', className = '' }) {
  const c = scheme[color] ?? scheme.emerald
  return (
    <div
      className={[
        floatClass,
        'flex flex-col items-center justify-center',
        c.bg, `border ${c.border}`,
        'rounded-2xl px-4 py-3.5 min-w-[84px] cursor-default select-none',
        className,
      ].join(' ')}
      style={{ boxShadow: '0 1px 3px 0 rgb(0 0 0 / .03)' }}
    >
      {Icon && <Icon size={17} className={`${c.icon} mb-1.5`} strokeWidth={2} />}
      <p className={`text-xl font-extrabold ${c.num} leading-none tabular-nums`}>{value}</p>
      <p className="text-[10px] text-slate-500 text-center mt-1.5 leading-tight">{label}</p>
    </div>
  )
}
