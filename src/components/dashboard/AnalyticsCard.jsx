// src/components/dashboard/AnalyticsCard.jsx
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown, CalendarDays, Users, Sparkles, CheckCircle2 } from 'lucide-react'
import { Card } from '../ui'

const iconMap = { CalendarDays, Users, Sparkles, CheckCircle2 }

export default function AnalyticsCard({ label, value, change, icon, trend, index }) {
  const Icon = iconMap[icon]
  const isUp = trend === 'up'

  return (
    <Card
      hover
      className="p-5 cursor-default group"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Icon + badge row */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors duration-200">
            {Icon && <Icon size={16} className="text-emerald-600" strokeWidth={2} />}
          </div>

          <motion.span
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08 + 0.18 }}
            className={[
              'inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 rounded-full',
              isUp ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600',
            ].join(' ')}
          >
            {isUp
              ? <TrendingUp  size={10} strokeWidth={2.5} />
              : <TrendingDown size={10} strokeWidth={2.5} />
            }
            {change}
          </motion.span>
        </div>

        {/* Value */}
        <p className="text-[26px] font-extrabold text-slate-800 leading-none tracking-tight tabular-nums mb-1">
          {value}
        </p>
        <p className="text-xs text-slate-500 font-medium">{label}</p>

        {/* Accent rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: index * 0.08 + 0.32, duration: 0.5, ease: 'easeOut' }}
          style={{ originX: 0 }}
          className="mt-4 h-px bg-gradient-to-r from-emerald-300 to-transparent rounded-full"
        />
      </motion.div>
    </Card>
  )
}
