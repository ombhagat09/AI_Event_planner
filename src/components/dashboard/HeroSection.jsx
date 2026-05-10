// src/components/dashboard/HeroSection.jsx
import { motion } from 'framer-motion'
import { CalendarDays, Sparkles, TrendingUp, ArrowRight } from 'lucide-react'
import { Card, Badge, StatPill } from '../ui'
import { formatDate } from '../../utils/formatters'

const stats = [
  { label: 'Events\nThis Week', value: '3',   icon: CalendarDays, color: 'emerald', floatClass: 'float-anim',   delay: 0.15 },
  { label: 'AI Tips\nReady',    value: '12',  icon: Sparkles,     color: 'sky',     floatClass: 'float-anim-2', delay: 0.22 },
  { label: 'Success\nRate',     value: '94%', icon: TrendingUp,   color: 'violet',  floatClass: 'float-anim-3', delay: 0.29 },
]

export default function HeroSection() {
  const today = formatDate(new Date().toISOString().split('T')[0], true);

  return (
    <Card className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
      {/* Greeting */}
      <div className="flex-1 min-w-0">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Badge variant="emerald" dot pulse className="mb-3">{today}</Badge>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08, duration: 0.4 }}
          className="text-2xl font-extrabold text-slate-800 tracking-tight leading-tight"
        >
          Good morning, Om 👋
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="mt-2 text-sm text-slate-500 leading-relaxed"
        >
          You have{' '}
          <strong className="font-semibold text-slate-700">3 upcoming events</strong>
          {' '}and{' '}
          <strong className="font-semibold text-emerald-600">4 pending tasks</strong>
          {' '}today.
        </motion.p>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          whileHover={{ x: 3 }}
          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors focus-visible:outline-none group"
        >
          View full schedule
          <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
        </motion.button>
      </div>

      {/* Stat Tiles */}
      <div className="flex gap-3 flex-shrink-0">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: s.delay, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <StatPill
              icon={s.icon}
              value={s.value}
              label={s.label}
              color={s.color}
              floatClass={s.floatClass}
            />
          </motion.div>
        ))}
      </div>
    </Card>
  )
}
