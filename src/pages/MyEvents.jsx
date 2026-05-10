// src/pages/MyEvents.jsx
import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Plus, LayoutGrid, List, Filter,
  CalendarDays, Clock, MapPin, Users, Edit2, Trash2, Copy,
  SlidersHorizontal, X, RefreshCw,
} from 'lucide-react'
import { Button, Badge, Card, SectionHeader } from '../components/ui'
import EventDetailDrawer   from '../components/events/EventDetailDrawer'
import { CATEGORIES, STATUSES, STATUS_COLORS, CATEGORY_COLORS, ACCENT_BARS } from '../data/mockEvents'
import { formatDate } from '../utils/formatters'

/* ── helpers ─────────────────────────────────────────────── */
const statusBadgeVariant = {
  confirmed: 'emerald', planning: 'sky', pending: 'amber', cancelled: 'red',
}

/* ── Stats bar ───────────────────────────────────────────── */
function StatsBar({ stats }) {
  const items = [
    { label: 'Total Events',     value: stats.total,            color: 'text-slate-800' },
    { label: 'Confirmed',        value: stats.confirmed,        color: 'text-emerald-600' },
    { label: 'Planning',         value: stats.planning,         color: 'text-sky-600' },
    { label: 'Pending',          value: stats.pending,          color: 'text-amber-600' },
    { label: 'Total Registered', value: stats.totalRegistered,  color: 'text-slate-800' },
  ]
  return (
    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
      {items.map((it) => (
        <Card key={it.label} className="px-4 py-3 text-center">
          <p className={`text-xl font-extrabold tabular-nums ${it.color}`}>{it.value}</p>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{it.label}</p>
        </Card>
      ))}
    </div>
  )
}

/* ── Filter bar ──────────────────────────────────────────── */
function FilterBar({ search, setSearch, category, setCategory, status, setStatus, onReset, hasFilters }) {
  return (
    <Card className="px-4 py-3 flex flex-col sm:flex-row items-start sm:items-center gap-3">
      {/* Search */}
      <div className="relative flex-1 min-w-0">
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search events by title, location, tags…"
          className="w-full h-8 pl-8 pr-3 text-xs bg-slate-50 border border-slate-200 rounded-xl placeholder:text-slate-400 text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-300/60 focus:border-emerald-400 focus:bg-white transition-all"
        />
      </div>

      {/* Category */}
      <div className="relative">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="h-8 pl-3 pr-7 text-xs bg-slate-50 border border-slate-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-300/60 text-slate-700 transition-all"
        >
          {CATEGORIES.map((c) => <option key={c.value} value={c.value}>{c.label}</option>)}
        </select>
        <Filter size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>

      {/* Status */}
      <div className="relative">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-8 pl-3 pr-7 text-xs bg-slate-50 border border-slate-200 rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-300/60 text-slate-700 transition-all"
        >
          {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        <SlidersHorizontal size={11} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      </div>

      {/* Reset */}
      <AnimatePresence>
        {hasFilters && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={onReset}
            className="h-8 px-3 flex items-center gap-1.5 text-xs text-slate-500 hover:text-red-500 bg-slate-50 border border-slate-200 rounded-xl hover:border-red-200 hover:bg-red-50 transition-all"
          >
            <X size={11} /> Clear
          </motion.button>
        )}
      </AnimatePresence>
    </Card>
  )
}

/* ── Event Grid Card ─────────────────────────────────────── */
function EventGridCard({ event, index, onView, onEdit, onDelete, onDuplicate }) {
  const pct = event.capacity > 0 ? Math.round((event.registered / event.capacity) * 100) : 0
  const barCls = ACCENT_BARS[event.color] ?? 'bg-emerald-500'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.06, duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
    >
      <Card hover accent={event.color} className="group cursor-pointer" onClick={() => onView(event)}>
        <div className="p-5 pl-6">
          {/* Top row */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-700 transition-colors leading-snug flex-1 min-w-0">
              {event.title}
            </h3>
            <Badge variant={statusBadgeVariant[event.status]} className="flex-shrink-0 capitalize">
              {event.status}
            </Badge>
          </div>

          {/* Category */}
          <span className={`inline-block text-[10px] font-semibold px-2 py-0.5 rounded-full border mb-3 capitalize ${CATEGORY_COLORS[event.category] ?? ''}`}>
            {event.category}
          </span>

          {/* Meta */}
          <div className="space-y-1.5 mb-4">
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <CalendarDays size={11} strokeWidth={2} className="flex-shrink-0 text-slate-400" />
              {formatDate(event.date)}
              {event.time && <><span className="text-slate-300">·</span><Clock size={11} className="text-slate-400" />{event.time}</>}
            </p>
            <p className="flex items-center gap-1.5 text-[11px] text-slate-500">
              <MapPin size={11} strokeWidth={2} className="flex-shrink-0 text-slate-400" />
              <span className="truncate">{event.location}</span>
            </p>
          </div>

          {/* Capacity */}
          {event.capacity > 0 && (
            <div className="mb-4">
              <div className="flex items-center justify-between mb-1">
                <span className="flex items-center gap-1 text-[11px] text-slate-400">
                  <Users size={11} /> {event.registered} / {event.capacity}
                </span>
                <span className="text-[11px] font-bold text-slate-600 tabular-nums">{pct}%</span>
              </div>
              <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ delay: index * 0.06 + 0.4, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={`h-full rounded-full ${barCls}`}
                />
              </div>
            </div>
          )}

          {/* Tags */}
          {event.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-4">
              {event.tags.slice(0, 3).map((t) => (
                <span key={t} className="text-[10px] bg-slate-50 text-slate-500 border border-slate-200 px-1.5 py-0.5 rounded-full">
                  {t}
                </span>
              ))}
              {event.tags.length > 3 && (
                <span className="text-[10px] text-slate-400">+{event.tags.length - 3}</span>
              )}
            </div>
          )}

          {/* Footer actions */}
          <div
            className="pt-3 border-t border-slate-50 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => onEdit(event)}
              className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 px-2 py-1 rounded-lg transition-all"
            >
              <Edit2 size={11} /> Edit
            </button>
            <button
              onClick={() => onDuplicate(event.id)}
              className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-sky-700 hover:bg-sky-50 px-2 py-1 rounded-lg transition-all"
            >
              <Copy size={11} /> Duplicate
            </button>
            <button
              onClick={() => onDelete(event)}
              className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-red-600 hover:bg-red-50 px-2 py-1 rounded-lg transition-all ml-auto"
            >
              <Trash2 size={11} /> Delete
            </button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

/* ── Event List Row ──────────────────────────────────────── */
function EventListRow({ event, index, onView, onEdit, onDelete, onDuplicate }) {
  const pct = event.capacity > 0 ? Math.round((event.registered / event.capacity) * 100) : 0
  const barCls = ACCENT_BARS[event.color] ?? 'bg-emerald-500'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 8 }}
      transition={{ delay: index * 0.04, duration: 0.32 }}
    >
      <Card hover className="group cursor-pointer" onClick={() => onView(event)}>
        <div className="flex items-center gap-4 px-5 py-4">
          {/* Colour dot */}
          <div className={`w-1.5 h-10 rounded-full flex-shrink-0 ${barCls}`} />

          {/* Title + meta */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-sm font-semibold text-slate-800 group-hover:text-emerald-700 transition-colors truncate">
                {event.title}
              </h3>
              <Badge variant={statusBadgeVariant[event.status]} className="flex-shrink-0 capitalize">
                {event.status}
              </Badge>
            </div>
            <p className="flex items-center gap-2 text-[11px] text-slate-400">
              <CalendarDays size={11} /> {formatDate(event.date)}
              <MapPin size={11} className="ml-1" />
              <span className="truncate max-w-[180px]">{event.location}</span>
            </p>
          </div>

          {/* Category */}
          <span className={`hidden sm:inline text-[10px] font-semibold px-2 py-0.5 rounded-full border capitalize flex-shrink-0 ${CATEGORY_COLORS[event.category] ?? ''}`}>
            {event.category}
          </span>

          {/* Capacity bar */}
          {event.capacity > 0 && (
            <div className="hidden md:block w-28 flex-shrink-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] text-slate-400">{event.registered}/{event.capacity}</span>
                <span className="text-[10px] font-bold text-slate-600 tabular-nums">{pct}%</span>
              </div>
              <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${barCls}`} style={{ width: `${pct}%` }} />
              </div>
            </div>
          )}

          {/* Actions */}
          <div
            className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={() => onEdit(event)}      className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all"><Edit2  size={13} /></button>
            <button onClick={() => onDuplicate(event.id)} className="p-1.5 rounded-lg text-slate-400 hover:text-sky-600     hover:bg-sky-50     transition-all"><Copy   size={13} /></button>
            <button onClick={() => onDelete(event)}    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500     hover:bg-red-50     transition-all"><Trash2 size={13} /></button>
          </div>
        </div>
      </Card>
    </motion.div>
  )
}

/* ── Empty state ─────────────────────────────────────────── */
function EmptyEvents({ hasFilters, onClear, onCreate }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center py-20 text-center"
    >
      <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center mb-4">
        <CalendarDays size={28} className="text-emerald-400" />
      </div>
      <h3 className="text-sm font-bold text-slate-700 mb-1">
        {hasFilters ? 'No events match your filters' : 'No events yet'}
      </h3>
      <p className="text-xs text-slate-400 mb-5 max-w-xs leading-relaxed">
        {hasFilters
          ? 'Try adjusting your search or filter criteria.'
          : 'Create your first event and start planning with AI.'
        }
      </p>
      {hasFilters
        ? <Button variant="secondary" size="sm" icon={X} onClick={onClear}>Clear filters</Button>
        : <Button variant="primary"   size="md" icon={Plus} onClick={onCreate}>Create First Event</Button>
      }
    </motion.div>
  )
}

/* ── MyEvents Page ───────────────────────────────────────── */
export default function MyEvents({ events, stats, onAdd, onUpdate, onDelete, onDuplicate, onRequestEdit }) {
  const [search,   setSearch]   = useState('')
  const [category, setCategory] = useState('all')
  const [status,   setStatus]   = useState('all')
  const [view,     setView]     = useState('grid')   // 'grid' | 'list'
  const [detail,   setDetail]   = useState(null)     // event to show in drawer

  const [toDelete, setToDelete] = useState(null)     // event pending delete

  const hasFilters = search || category !== 'all' || status !== 'all'

  const filtered = useMemo(() => {
    let list = [...events]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter((e) =>
        e.title.toLowerCase().includes(q) ||
        e.location?.toLowerCase().includes(q) ||
        e.tags?.some((t) => t.toLowerCase().includes(q)) ||
        e.description?.toLowerCase().includes(q)
      )
    }
    if (category !== 'all') list = list.filter((e) => e.category === category)
    if (status   !== 'all') list = list.filter((e) => e.status   === status)
    return list
  }, [events, search, category, status])

  const resetFilters = () => { setSearch(''); setCategory('all'); setStatus('all') }

  // Open edit modal via App-level handler
  const handleEdit = (event) => { setDetail(null); onRequestEdit(event) }

  // Confirm delete
  const handleDeleteConfirmed = () => {
    if (!toDelete) return
    onDelete(toDelete.id)
    setToDelete(null)
    if (detail?.id === toDelete.id) setDetail(null)
  }

  return (
    <div className="px-4 md:px-6 py-5 max-w-[1440px] mx-auto space-y-5">

      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h1 className="text-xl font-extrabold text-slate-800 tracking-tight">My Events</h1>
          <p className="text-xs text-slate-400 mt-0.5">{stats.total} events · {stats.confirmed} confirmed</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onAdd}
            className="h-8 px-3 flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all"
            title="Reset to seed data"
          >
            <RefreshCw size={12} />
            <span className="hidden sm:inline">Reset</span>
          </button>
          <Button variant="primary" size="sm" icon={Plus} onClick={onAdd}>New Event</Button>
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <StatsBar stats={stats} />
      </motion.div>

      {/* Filters + View Toggle */}
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <div className="flex items-center gap-3">
          <div className="flex-1">
            <FilterBar
              search={search} setSearch={setSearch}
              category={category} setCategory={setCategory}
              status={status} setStatus={setStatus}
              onReset={resetFilters}
              hasFilters={!!hasFilters}
            />
          </div>
          {/* View toggle */}
          <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden flex-shrink-0" style={{ boxShadow: '0 1px 3px 0 rgb(0 0 0 / .04)' }}>
            {[
              { v: 'grid', Icon: LayoutGrid },
              { v: 'list', Icon: List },
            ].map(({ v, Icon }) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={[
                  'h-9 w-9 flex items-center justify-center transition-all',
                  view === v ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600',
                ].join(' ')}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Results count */}
      {hasFilters && filtered.length > 0 && (
        <p className="text-xs text-slate-400">
          Showing <span className="font-semibold text-slate-600">{filtered.length}</span> of {events.length} events
        </p>
      )}

      {/* Event list / grid */}
      {filtered.length === 0 ? (
        <EmptyEvents hasFilters={!!hasFilters} onClear={resetFilters} onCreate={onAdd} />
      ) : view === 'grid' ? (
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((event, i) => (
              <EventGridCard
                key={event.id} event={event} index={i}
                onView={setDetail} onEdit={handleEdit}
                onDelete={setToDelete} onDuplicate={onDuplicate}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      ) : (
        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((event, i) => (
              <EventListRow
                key={event.id} event={event} index={i}
                onView={setDetail} onEdit={handleEdit}
                onDelete={setToDelete} onDuplicate={onDuplicate}
              />
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Detail Drawer */}
      <EventDetailDrawer
        event={detail}
        onClose={() => setDetail(null)}
        onEdit={handleEdit}
        onDelete={setToDelete}
        onDuplicate={onDuplicate}
      />

      {/* Delete confirm (inline — avoids another modal import chain) */}
      <AnimatePresence>
        {toDelete && (
          <>
            <motion.div
              key="del-overlay"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-900/50 z-[60] backdrop-blur-[2px]"
              onClick={() => setToDelete(null)}
            />
            <motion.div
              key="del-dialog"
              initial={{ opacity: 0, scale: 0.9, y: 16 }}
              animate={{ opacity: 1, scale: 1,   y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 8 }}
              transition={{ type: 'spring', stiffness: 340, damping: 28 }}
              className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
            >
              <div
                className="bg-white rounded-2xl shadow-2xl w-full max-w-sm pointer-events-auto p-6"
                style={{ boxShadow: '0 20px 60px -8px rgb(0 0 0 / .20)' }}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center mb-4">
                  <Trash2 size={18} className="text-red-500" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-800 mb-1">Delete Event?</h3>
                <p className="text-xs text-slate-500 mb-5 leading-relaxed">
                  "<span className="font-semibold text-slate-700">{toDelete?.title}</span>" will be permanently removed.
                </p>
                <div className="flex items-center justify-end gap-3">
                  <button onClick={() => setToDelete(null)} className="text-sm text-slate-400 hover:text-slate-600 transition-colors font-medium">Cancel</button>
                  <button
                    onClick={handleDeleteConfirmed}
                    className="px-4 py-2 text-xs font-bold bg-red-500 hover:bg-red-600 text-white rounded-xl transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>


    </div>
  )
}
