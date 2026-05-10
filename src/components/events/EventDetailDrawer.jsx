// src/components/events/EventDetailDrawer.jsx
// Slide-in panel showing full event details with quick actions
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, CalendarDays, Clock, MapPin, Users, Tag,
  Edit2, Trash2, Copy, ExternalLink, DollarSign,
  User, CheckCircle2, AlertCircle, Loader,
} from 'lucide-react'
import { Button, Badge } from '../ui'
import { STATUS_COLORS, CATEGORY_COLORS, ACCENT_BARS } from '../../data/mockEvents'
import { formatDate } from '../../utils/formatters'

const STATUS_ICONS = {
  confirmed: { Icon: CheckCircle2, cls: 'text-emerald-500' },
  planning:  { Icon: Loader,       cls: 'text-sky-500' },
  pending:   { Icon: AlertCircle,  cls: 'text-amber-500' },
  cancelled: { Icon: X,            cls: 'text-red-500' },
}

const statusBadgeVariant = {
  confirmed: 'emerald',
  planning:  'sky',
  pending:   'amber',
  cancelled: 'red',
}

function Detail({ icon: Icon, label, value }) {
  if (!value) return null
  return (
    <div className="flex items-start gap-3">
      <div className="w-7 h-7 bg-slate-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
        <Icon size={13} className="text-slate-500" />
      </div>
      <div>
        <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{label}</p>
        <p className="text-sm text-slate-700 mt-0.5 leading-snug">{value}</p>
      </div>
    </div>
  )
}

export default function EventDetailDrawer({ event, onClose, onEdit, onDelete, onDuplicate }) {
  if (!event) return null

  const pct = event.capacity > 0 ? Math.round((event.registered / event.capacity) * 100) : 0
  const barCls = ACCENT_BARS[event.color] ?? 'bg-emerald-500'
  const si = STATUS_ICONS[event.status] ?? STATUS_ICONS.pending
  const StatusIcon = si.Icon

  const fmt = (dateStr) => formatDate(dateStr, true)

  const timeRange = [event.time, event.endTime].filter(Boolean).join(' – ')

  return (
    <AnimatePresence>
      {event && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/30 z-40 backdrop-blur-[1px]"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 280, damping: 28 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white shadow-2xl flex flex-col overflow-hidden"
            style={{ boxShadow: '-4px 0 32px 0 rgb(0 0 0 / .12)' }}
          >
            {/* Top colour strip */}
            <div className={`h-1.5 w-full ${barCls}`} />

            {/* Header */}
            <div className="px-6 py-5 border-b border-slate-100 flex-shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={statusBadgeVariant[event.status]} dot>
                      {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                    </Badge>
                    {event.category && (
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize ${CATEGORY_COLORS[event.category] ?? ''}`}>
                        {event.category}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg font-extrabold text-slate-800 tracking-tight leading-tight">
                    {event.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-400 flex-shrink-0"
                >
                  <X size={17} />
                </button>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-4">
                <Button variant="primary" size="sm" icon={Edit2} onClick={() => { onClose(); onEdit(event) }}>
                  Edit
                </Button>
                <Button variant="secondary" size="sm" icon={Copy} onClick={() => { onDuplicate(event.id); onClose() }}>
                  Duplicate
                </Button>
                <button
                  onClick={() => { onDelete(event); onClose() }}
                  className="ml-auto p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all"
                  title="Delete event"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              {/* Capacity meter */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-600">Registration</span>
                  <span className="text-xs font-bold text-slate-800 tabular-nums">
                    {event.registered} / {event.capacity || '—'}
                  </span>
                </div>
                <div className="h-2 bg-slate-200 rounded-full overflow-hidden mb-1">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className={`h-full rounded-full ${barCls}`}
                  />
                </div>
                <p className="text-[11px] text-slate-400">{pct}% capacity filled</p>
              </div>

              {/* Details grid */}
              <div className="space-y-4">
                <Detail icon={CalendarDays} label="Date"       value={fmt(event.date)} />
                <Detail icon={Clock}        label="Time"       value={timeRange} />
                <Detail icon={MapPin}       label="Location"   value={event.location} />
                <Detail icon={Users}        label="Capacity"   value={event.capacity ? `${event.capacity} attendees` : undefined} />
                <Detail icon={User}         label="Organizer"  value={event.organizer} />
                <Detail icon={DollarSign}   label="Budget"     value={event.budget ? `₹${event.budget.toLocaleString('en-IN')}` : undefined} />
              </div>

              {/* Description */}
              {event.description && (
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">About</p>
                  <p className="text-sm text-slate-600 leading-[1.75]">{event.description}</p>
                </div>
              )}

              {/* Tags */}
              {event.tags?.length > 0 && (
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Tag size={10} /> Tags
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {event.tags.map((t) => (
                      <span key={t} className="text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Created at */}
              <p className="text-[11px] text-slate-400 pt-2 border-t border-slate-50">
                Created {formatDate(event.createdAt)}
              </p>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
