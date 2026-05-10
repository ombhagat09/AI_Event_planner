// src/components/dashboard/EventCard.jsx
import { motion } from 'framer-motion'
import { MapPin, Clock, Users, ArrowRight } from 'lucide-react'
import { Card, Badge } from '../ui'
import { formatDate } from '../../utils/formatters'

const statusVariant = { confirmed: 'emerald', planning: 'sky', pending: 'amber' }
const accentColor   = { emerald: 'emerald',  sky: 'sky',      violet: 'violet' }

const barCls = {
  emerald: 'bg-emerald-500',
  sky:     'bg-sky-500',
  violet:  'bg-violet-500',
}

export default function EventCard({ event, index }) {
  const { title, date, time, location, status, capacity, color } = event

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.09 + 0.15, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card hover accent={accentColor[color]} className="group cursor-pointer">
        <div className="p-5 pl-6">
          {/* Title + Status */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors leading-snug flex-1 min-w-0">
              {title}
            </h3>
            <Badge variant={statusVariant[status]} className="flex-shrink-0 capitalize">
              {status}
            </Badge>
          </div>

          {/* Meta */}
          <div className="space-y-1 mb-4">
            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <Clock size={11} strokeWidth={2} className="flex-shrink-0" />
              {formatDate(date)} · {time}
            </p>
            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <MapPin size={11} strokeWidth={2} className="flex-shrink-0" />
              {location}
            </p>
          </div>

          {/* Capacity */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <span className="flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                <Users size={11} strokeWidth={2} />
                Capacity
              </span>
              <span className="text-[11px] font-bold text-slate-700 tabular-nums">{capacity}%</span>
            </div>
            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${capacity}%` }}
                transition={{ delay: index * 0.09 + 0.5, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className={`h-full rounded-full ${barCls[color]}`}
              />
            </div>
          </div>

          {/* Footer CTA */}
          <div className="mt-4 pt-3 border-t border-slate-50 flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400 group-hover:text-emerald-600 transition-colors">
              View details
            </span>
            <ArrowRight
              size={13}
              className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all duration-200"
            />
          </div>
        </div>
      </Card>
    </motion.div>
  )
}
