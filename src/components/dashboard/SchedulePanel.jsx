// src/components/dashboard/SchedulePanel.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarClock, ChevronRight, ChevronLeft } from 'lucide-react'
import { Card, SectionHeader, EmptyState } from '../ui'

const week = [
  { day: 'Mon', date: '12', events: 1 },
  { day: 'Tue', date: '13', events: 0 },
  { day: 'Wed', date: '14', events: 2 },
  { day: 'Thu', date: '15', events: 3 },
  { day: 'Fri', date: '16', events: 1 },
  { day: 'Sat', date: '17', events: 0 },
  { day: 'Sun', date: '18', events: 0 },
]

const dayEvents = {
  '12': [{ time: '02:00 PM', title: 'Venue walkthrough', type: 'Logistics', color: 'bg-slate-400' }],
  '13': [],
  '14': [
    { time: '10:00 AM', title: 'Content review', type: 'Creative', color: 'bg-violet-500' },
    { time: '03:00 PM', title: 'Sponsor briefing', type: 'Business', color: 'bg-amber-500' },
  ],
  '15': [
    { time: '09:00 AM', title: 'Tech Summit Keynote', type: 'Keynote', color: 'bg-emerald-500' },
    { time: '12:00 PM', title: 'Networking Lunch', type: 'Social', color: 'bg-sky-500' },
    { time: '03:30 PM', title: 'Product Showcase', type: 'Demo', color: 'bg-violet-500' },
  ],
  '16': [{ time: '11:00 AM', title: 'Post-event review', type: 'Internal', color: 'bg-slate-400' }],
  '17': [],
  '18': [],
}

function DayPill({ day, date, events, active, onSelect }) {
  return (
    <motion.button
      whileHover={active ? {} : { scale: 1.07 }}
      whileTap={{ scale: 0.93 }}
      onClick={() => onSelect(date)}
      className={[
        'flex flex-col items-center py-2.5 rounded-xl transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400',
        active
          ? 'bg-emerald-500 shadow-md shadow-emerald-200/60'
          : 'hover:bg-slate-50',
      ].join(' ')}
    >
      <span className={`text-[9px] font-bold uppercase tracking-wider ${active ? 'text-emerald-100' : 'text-slate-400'}`}>
        {day}
      </span>
      <span className={`text-sm font-extrabold mt-0.5 tabular-nums ${active ? 'text-white' : 'text-slate-800'}`}>
        {date}
      </span>
      {events > 0 && (
        <span className={`mt-1 w-1 h-1 rounded-full ${active ? 'bg-emerald-200' : 'bg-emerald-400'}`} />
      )}
    </motion.button>
  )
}

function EventRow({ ev, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -6 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.06 }}
      className="flex items-center gap-3 py-2 px-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
    >
      <div className={`w-1 h-9 rounded-full ${ev.color} flex-shrink-0`} />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-slate-700 truncate group-hover:text-emerald-700 transition-colors">
          {ev.title}
        </p>
        <p className="text-[10px] text-slate-400 font-medium mt-0.5">{ev.type}</p>
      </div>
      <span className="text-[10px] font-mono font-semibold text-slate-500 flex-shrink-0">{ev.time}</span>
    </motion.div>
  )
}

export default function SchedulePanel() {
  const [selected, setSelected] = useState('15')

  const events      = dayEvents[selected] ?? []
  const selectedDay = week.find((d) => d.date === selected)

  return (
    <Card className="p-5">
      <SectionHeader
        title="Weekly Schedule"
        action="Full view"
        className="mb-4"
      />

      {/* Month nav */}
      <div className="flex items-center gap-1 mb-3 justify-end -mt-8">
        <button className="p-1 rounded-lg hover:bg-slate-100 transition-colors text-slate-400"><ChevronLeft size={13} /></button>
        <span className="text-[11px] font-semibold text-slate-500 px-1">May 2026</span>
        <button className="p-1 rounded-lg hover:bg-slate-100 transition-colors text-slate-400"><ChevronRight size={13} /></button>
      </div>

      {/* Day pills */}
      <div className="grid grid-cols-7 gap-1 mb-4">
        {week.map((d) => (
          <DayPill key={d.day} {...d} active={d.date === selected} onSelect={setSelected} />
        ))}
      </div>

      {/* Day label */}
      <div className="flex items-center gap-2 mb-2">
        <p className="text-xs font-bold text-slate-600">
          {selectedDay?.day}, May {selected}
        </p>
        {events.length > 0 && (
          <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-full">
            {events.length} event{events.length !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Events */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selected}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.18 }}
        >
          {events.length === 0
            ? <EmptyState emoji="📭" message="No events scheduled" />
            : events.map((ev, i) => <EventRow key={i} ev={ev} index={i} />)
          }
        </motion.div>
      </AnimatePresence>
    </Card>
  )
}
