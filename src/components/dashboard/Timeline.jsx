// src/components/dashboard/Timeline.jsx
import { motion } from 'framer-motion'
import { timelineItems } from '../../constants/navItems'
import { CheckCircle2, Clock, Circle, ChevronRight } from 'lucide-react'
import { Card, SectionHeader } from '../ui'

const cfg = {
  done:     { Icon: CheckCircle2, iconCls: 'text-emerald-500', dotCls: 'bg-emerald-500',  lineCls: 'bg-emerald-100', tagCls: 'bg-emerald-50 text-emerald-700',  ringCls: '',                    label: 'Done' },
  active:   { Icon: Clock,        iconCls: 'text-sky-500',     dotCls: 'bg-sky-500',      lineCls: 'bg-sky-100',     tagCls: 'bg-sky-50 text-sky-700',          ringCls: 'ring-2 ring-sky-200', label: 'Live' },
  upcoming: { Icon: Circle,       iconCls: 'text-slate-300',   dotCls: 'bg-slate-200',    lineCls: 'bg-slate-100',   tagCls: '',                                ringCls: '',                    label: '' },
}

function LegendDot({ color, label }) {
  return (
    <span className="flex items-center gap-1.5 text-[11px] text-slate-500 font-medium">
      <span className={`w-2 h-2 rounded-full ${color}`} />
      {label}
    </span>
  )
}

export default function Timeline() {
  return (
    <Card className="p-5">
      <SectionHeader
        title="Event Timeline"
        subtitle="Tech Summit 2026 · May 15"
        action="Full program"
        className="mb-4"
      />

      {/* Legend */}
      <div className="flex items-center gap-4 mb-5 pb-4 border-b border-slate-50">
        <LegendDot color="bg-emerald-500" label="Done" />
        <LegendDot color="bg-sky-500"     label="Live" />
        <LegendDot color="bg-slate-200"   label="Upcoming" />
      </div>

      {/* Items */}
      <div>
        {timelineItems.map((item, i) => {
          const c = cfg[item.status]
          const Icon = c.Icon
          const isLast = i === timelineItems.length - 1
          const isUpcoming = item.status === 'upcoming'

          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.065, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="flex gap-4"
            >
              {/* Connector */}
              <div className="flex flex-col items-center w-8 flex-shrink-0">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center z-10 flex-shrink-0 ${
                    item.status === 'done'   ? 'bg-emerald-50' :
                    item.status === 'active' ? `bg-sky-50 ${c.ringCls}` :
                    'bg-slate-50'
                  }`}
                >
                  <Icon size={15} className={c.iconCls} strokeWidth={item.status === 'active' ? 2.2 : 2} />
                </motion.div>
                {!isLast && (
                  <div className={`w-0.5 flex-1 my-1.5 ${c.lineCls} rounded-full min-h-[20px]`} />
                )}
              </div>

              {/* Content */}
              <div className={`flex-1 ${isLast ? 'pb-0' : 'pb-5'}`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className={`text-sm font-semibold leading-tight ${isUpcoming ? 'text-slate-400' : 'text-slate-800'}`}>
                        {item.title}
                      </p>
                      {!isUpcoming && c.label && (
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${c.tagCls}`}>
                          {c.label}
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{item.team}</p>
                  </div>
                  <span className={`text-[11px] font-mono font-semibold flex-shrink-0 ${isUpcoming ? 'text-slate-300' : 'text-slate-500'}`}>
                    {item.time}
                  </span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </Card>
  )
}
