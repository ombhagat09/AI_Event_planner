// src/components/events/EventModal.jsx
import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, CalendarDays, Clock, MapPin, Users, Tag,
  Sparkles, ChevronDown, DollarSign, User,
} from 'lucide-react'
import { Button, Badge } from '../ui'
import { CATEGORIES, COLOR_OPTIONS, STATUSES } from '../../data/mockEvents'

/* ── helpers ─────────────────────────────────────────────── */
const EMPTY = {
  title: '', description: '', date: '', time: '', endTime: '',
  location: '', category: 'conference', status: 'planning',
  capacity: '', organizer: '', budget: '', color: 'emerald', tags: [],
}

function Field({ label, required, error, children }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        {label}{required && <span className="text-red-400 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-[11px] text-red-500 mt-1">{error}</p>}
    </div>
  )
}

const inputCls = [
  'w-full h-9 text-sm bg-slate-50 border border-slate-200 rounded-xl',
  'px-3 text-slate-800 placeholder:text-slate-400',
  'focus:outline-none focus:ring-2 focus:ring-emerald-300/60 focus:border-emerald-400 focus:bg-white',
  'transition-all duration-150',
].join(' ')

const selectCls = inputCls + ' appearance-none cursor-pointer pr-8'

function Select({ value, onChange, options }) {
  return (
    <div className="relative">
      <select value={value} onChange={(e) => onChange(e.target.value)} className={selectCls}>
        {options.filter((o) => o.value !== 'all').map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
      <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
    </div>
  )
}

/* ── Tag input ───────────────────────────────────────────── */
function TagInput({ tags, onChange }) {
  const [input, setInput] = useState('')
  const add = () => {
    const t = input.trim()
    if (t && !tags.includes(t)) onChange([...tags, t])
    setInput('')
  }
  const remove = (t) => onChange(tags.filter((x) => x !== t))
  return (
    <div>
      <div className="flex gap-2 mb-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add() } }}
          placeholder="Type tag and press Enter…"
          className={inputCls + ' flex-1'}
        />
        <Button variant="secondary" size="sm" onClick={add} type="button">Add</Button>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="inline-flex items-center gap-1 text-[11px] bg-emerald-50 border border-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">
              {t}
              <button type="button" onClick={() => remove(t)} className="hover:text-red-500 transition-colors">
                <X size={10} />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  )
}

/* ── Colour picker ───────────────────────────────────────── */
const COLOR_SWATCH = {
  emerald: 'bg-emerald-500',
  sky:     'bg-sky-500',
  violet:  'bg-violet-500',
  amber:   'bg-amber-400',
}

function ColorPicker({ value, onChange }) {
  return (
    <div className="flex gap-2">
      {COLOR_OPTIONS.map((c) => (
        <button
          key={c.value}
          type="button"
          onClick={() => onChange(c.value)}
          title={c.label}
          className={[
            'w-7 h-7 rounded-full transition-all duration-150',
            COLOR_SWATCH[c.value],
            value === c.value ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-105 opacity-70 hover:opacity-100',
          ].join(' ')}
        />
      ))}
    </div>
  )
}

/* ── Validation ──────────────────────────────────────────── */
function validate(form) {
  const errors = {}
  if (!form.title.trim())    errors.title    = 'Title is required'
  if (!form.date)            errors.date     = 'Date is required'
  if (!form.time)            errors.time     = 'Start time is required'
  if (!form.location.trim()) errors.location = 'Location is required'
  if (form.capacity && isNaN(Number(form.capacity))) errors.capacity = 'Must be a number'
  return errors
}

/* ── EventModal ──────────────────────────────────────────── */
export default function EventModal({ isOpen, onClose, onSubmit, initialData = null }) {
  const isEdit = !!initialData
  const [form, setForm]     = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [aiTip, setAiTip]   = useState('')

  // Reset/pre-fill form when modal opens
  useEffect(() => {
    if (isOpen) {
      setForm(initialData ? { ...EMPTY, ...initialData } : EMPTY)
      setErrors({})
      setAiTip('')
    }
  }, [isOpen, initialData])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, onClose])

  const set = useCallback((field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => ({ ...e, [field]: undefined }))
  }, [])

  // Fake AI tip when title is filled
  useEffect(() => {
    if (form.title.length > 5 && !isEdit) {
      const timer = setTimeout(() => {
        setAiTip(`For "${form.title}", AI suggests booking a venue with at least ${Math.max(100, Math.round((Number(form.capacity) || 100) * 1.2))} capacity and setting registration to open 6 weeks prior.`)
      }, 900)
      return () => clearTimeout(timer)
    } else {
      setAiTip('')
    }
  }, [form.title, form.capacity, isEdit])

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSaving(true)
    // Simulate brief async save
    setTimeout(() => {
      onSubmit({
        ...form,
        capacity: Number(form.capacity) || 0,
        budget: Number(form.budget) || 0,
      })
      setSaving(false)
      onClose()
    }, 500)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-slate-900/40 z-50 backdrop-blur-[3px]"
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0,  scale: 1 }}
            exit={{ opacity: 0, y: 20,  scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col pointer-events-auto"
              style={{ boxShadow: '0 24px 64px -8px rgb(0 0 0 / .18)' }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 flex-shrink-0">
                <div>
                  <h2 className="text-base font-extrabold text-slate-800 tracking-tight">
                    {isEdit ? 'Edit Event' : 'Create New Event'}
                  </h2>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {isEdit ? 'Update the event details below' : 'Fill in the details to create your event'}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-slate-100 transition-colors text-slate-400 hover:text-slate-600"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scrollable body */}
              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

                {/* AI tip */}
                <AnimatePresence>
                  {aiTip && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-start gap-2.5 bg-[#ecfdf5] border border-emerald-100 rounded-xl px-4 py-3"
                    >
                      <Sparkles size={14} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-slate-600 leading-relaxed">{aiTip}</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Title */}
                <Field label="Event Title" required error={errors.title}>
                  <input
                    value={form.title}
                    onChange={(e) => set('title', e.target.value)}
                    placeholder="e.g. Tech Summit 2026"
                    className={inputCls}
                    autoFocus
                  />
                </Field>

                {/* Description */}
                <Field label="Description">
                  <textarea
                    value={form.description}
                    onChange={(e) => set('description', e.target.value)}
                    placeholder="Describe the event, agenda, and goals…"
                    rows={3}
                    className={inputCls + ' !h-auto py-2.5 resize-none leading-relaxed'}
                  />
                </Field>

                {/* Date / Time row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Date" required error={errors.date}>
                    <div className="relative">
                      <CalendarDays size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="date"
                        value={form.date}
                        onChange={(e) => set('date', e.target.value)}
                        className={inputCls + ' pl-8'}
                      />
                    </div>
                  </Field>
                  <Field label="Start Time" required error={errors.time}>
                    <div className="relative">
                      <Clock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="time"
                        value={form.time}
                        onChange={(e) => set('time', e.target.value)}
                        className={inputCls + ' pl-8'}
                      />
                    </div>
                  </Field>
                  <Field label="End Time">
                    <div className="relative">
                      <Clock size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="time"
                        value={form.endTime}
                        onChange={(e) => set('endTime', e.target.value)}
                        className={inputCls + ' pl-8'}
                      />
                    </div>
                  </Field>
                </div>

                {/* Location */}
                <Field label="Location" required error={errors.location}>
                  <div className="relative">
                    <MapPin size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                    <input
                      value={form.location}
                      onChange={(e) => set('location', e.target.value)}
                      placeholder="e.g. Grand Ballroom A, Hyatt Regency"
                      className={inputCls + ' pl-8'}
                    />
                  </div>
                </Field>

                {/* Category / Status row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Category">
                    <Select value={form.category} onChange={(v) => set('category', v)} options={CATEGORIES} />
                  </Field>
                  <Field label="Status">
                    <Select value={form.status} onChange={(v) => set('status', v)} options={STATUSES} />
                  </Field>
                </div>

                {/* Capacity / Budget / Organizer */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Capacity" error={errors.capacity}>
                    <div className="relative">
                      <Users size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="number"
                        min="0"
                        value={form.capacity}
                        onChange={(e) => set('capacity', e.target.value)}
                        placeholder="200"
                        className={inputCls + ' pl-8'}
                      />
                    </div>
                  </Field>
                  <Field label="Budget (₹)">
                    <div className="relative">
                      <DollarSign size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        type="number"
                        min="0"
                        value={form.budget}
                        onChange={(e) => set('budget', e.target.value)}
                        placeholder="50000"
                        className={inputCls + ' pl-8'}
                      />
                    </div>
                  </Field>
                  <Field label="Organizer">
                    <div className="relative">
                      <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                      <input
                        value={form.organizer}
                        onChange={(e) => set('organizer', e.target.value)}
                        placeholder="Your name"
                        className={inputCls + ' pl-8'}
                      />
                    </div>
                  </Field>
                </div>

                {/* Tags */}
                <Field label="Tags">
                  <TagInput tags={form.tags} onChange={(v) => set('tags', v)} />
                </Field>

                {/* Colour */}
                <Field label="Event Colour">
                  <ColorPicker value={form.color} onChange={(v) => set('color', v)} />
                </Field>
              </form>

              {/* Footer */}
              <div className="flex items-center justify-between px-6 py-4 border-t border-slate-100 flex-shrink-0">
                <button
                  type="button"
                  onClick={onClose}
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors font-medium"
                >
                  Cancel
                </button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={handleSubmit}
                  disabled={saving}
                >
                  {saving
                    ? 'Saving…'
                    : isEdit ? 'Save Changes' : 'Create Event'
                  }
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
