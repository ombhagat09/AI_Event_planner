// src/App.jsx
import { useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Sidebar     from './components/layout/Sidebar'
import Navbar      from './components/layout/Navbar'
import Dashboard   from './pages/Dashboard'
import MyEvents    from './pages/MyEvents'
import Settings    from './pages/Settings'
import EventModal  from './components/events/EventModal'
import { useSidebar } from './hooks/useSidebar'
import { useEvents }  from './hooks/useEvents'

export default function App() {
  const { isOpen, isMobile, toggle, close } = useSidebar()
  const [activeTab, setActiveTab] = useState('dashboard')

  // Global event store
  const {
    events, addEvent, updateEvent, deleteEvent,
    duplicateEvent, resetToSeed, stats,
  } = useEvents()

  // Modal state — null = closed, {} = new, event = edit
  const [modalData, setModalData] = useState(null)

  const openNew  = useCallback(() => setModalData({}), [])
  const openEdit = useCallback((event) => setModalData(event), [])
  const closeModal = useCallback(() => setModalData(null), [])

  const handleSubmit = useCallback((formData) => {
    if (formData.id) {
      // Edit mode — id already exists
      updateEvent(formData.id, formData)
    } else {
      addEvent(formData)
    }
    closeModal()
  }, [addEvent, updateEvent, closeModal])

  // Sidebar "New Event" nav should be wired to the "events" tab + open modal
  const handleNavNewEvent = useCallback(() => {
    setActiveTab('events')
    openNew()
  }, [openNew])

  /* ── Page resolver ─────────────────────────────────────── */
  const renderPage = () => {
    switch (activeTab) {
      case 'events':
        return (
          <MyEvents
            events={events}
            stats={stats}
            onAdd={openNew}
            onUpdate={openEdit}
            onDelete={(ev) => deleteEvent(ev.id)}
            onDuplicate={duplicateEvent}
            onRequestEdit={openEdit}
          />
        )
      case 'settings':
        return <Settings />
      default:
        return <Dashboard events={events} onNewEvent={openNew} />
    }
  }

  return (
    <div className="flex h-screen overflow-hidden bg-[#f4fbf4]">
      {/* Sidebar */}
      <Sidebar
        isOpen={isOpen}
        isMobile={isMobile}
        onClose={close}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <Navbar onMenuClick={toggle} onNewEvent={openNew} onNavigate={setActiveTab} />

        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Global Event Modal */}
      <EventModal
        isOpen={modalData !== null}
        onClose={closeModal}
        onSubmit={handleSubmit}
        initialData={modalData?.id ? modalData : null}
      />
    </div>
  )
}
