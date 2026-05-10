// src/hooks/useEvents.js
import { useState, useCallback, useEffect } from 'react'
import { SEED_EVENTS } from '../data/mockEvents'

const LS_KEY = 'lumina_events'

function load() {
  try {
    const raw = localStorage.getItem(LS_KEY)
    if (raw) return JSON.parse(raw)
  } catch (_) { /* ignore */ }
  // First run — seed with mock data
  localStorage.setItem(LS_KEY, JSON.stringify(SEED_EVENTS))
  return SEED_EVENTS
}

function save(events) {
  localStorage.setItem(LS_KEY, JSON.stringify(events))
}

export function useEvents() {
  const [events, setEvents] = useState(load)

  // Persist on every change
  useEffect(() => { save(events) }, [events])

  /* ── CRUD ───────────────────────────────────────────────── */

  const addEvent = useCallback((data) => {
    const newEvent = {
      ...data,
      id: `evt-${Date.now()}`,
      createdAt: new Date().toISOString(),
      registered: 0,
    }
    setEvents((prev) => [newEvent, ...prev])
    return newEvent
  }, [])

  const updateEvent = useCallback((id, data) => {
    setEvents((prev) =>
      prev.map((e) => e.id === id ? { ...e, ...data } : e)
    )
  }, [])

  const deleteEvent = useCallback((id) => {
    setEvents((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const duplicateEvent = useCallback((id) => {
    setEvents((prev) => {
      const src = prev.find((e) => e.id === id)
      if (!src) return prev
      const copy = {
        ...src,
        id: `evt-${Date.now()}`,
        title: `${src.title} (Copy)`,
        status: 'planning',
        registered: 0,
        createdAt: new Date().toISOString(),
      }
      return [copy, ...prev]
    })
  }, [])

  const resetToSeed = useCallback(() => {
    setEvents(SEED_EVENTS)
  }, [])

  /* ── Derived helpers ────────────────────────────────────── */

  const getById = useCallback(
    (id) => events.find((e) => e.id === id) ?? null,
    [events]
  )

  const stats = {
    total:     events.length,
    confirmed: events.filter((e) => e.status === 'confirmed').length,
    planning:  events.filter((e) => e.status === 'planning').length,
    pending:   events.filter((e) => e.status === 'pending').length,
    totalRegistered: events.reduce((s, e) => s + (e.registered ?? 0), 0),
  }

  return {
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    duplicateEvent,
    resetToSeed,
    getById,
    stats,
  }
}
