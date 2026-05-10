// src/pages/Dashboard.jsx
import { motion } from 'framer-motion'
import HeroSection    from '../components/dashboard/HeroSection'
import AnalyticsCard  from '../components/dashboard/AnalyticsCard'
import EventCard      from '../components/dashboard/EventCard'
import AIPromptPanel  from '../components/dashboard/AIPromptPanel'
import Timeline       from '../components/dashboard/Timeline'
import TaskList       from '../components/dashboard/TaskList'
import SchedulePanel  from '../components/dashboard/SchedulePanel'
import CTABanner      from '../components/dashboard/CTABanner'
import Footer         from '../components/dashboard/Footer'
import { SectionHeader } from '../components/ui'
import { analyticsData, upcomingEvents } from '../constants/navItems'

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.08 } },
}
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] } },
}

export default function Dashboard({ events = [], onNewEvent }) {
  const displayEvents = events.slice(0, 3) // Show newest 3 events

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="px-4 md:px-6 py-5 space-y-5 max-w-[1440px] mx-auto"
    >
      {/* Hero */}
      <motion.div variants={fadeUp}>
        <HeroSection />
      </motion.div>

      {/* Analytics row */}
      <motion.div variants={fadeUp}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {analyticsData.map((card, i) => (
            <AnalyticsCard key={card.label} {...card} index={i} />
          ))}
        </div>
      </motion.div>

      {/* Main 3-col grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left — 2 cols */}
        <motion.div variants={fadeUp} className="lg:col-span-2 space-y-5">
          <div>
            <SectionHeader title="Upcoming Events" action="View all →" className="mb-3" />
            {displayEvents.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {displayEvents.map((event, i) => (
                  <EventCard key={event.id} event={event} index={i} />
                ))}
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-6 text-center">
                <p className="text-sm text-slate-500 mb-3">No upcoming events found.</p>
                <button
                  onClick={onNewEvent}
                  className="px-4 py-2 text-xs font-semibold bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg transition-colors"
                >
                  Create your first event
                </button>
              </div>
            )}
          </div>

          <AIPromptPanel />
          <Timeline />
        </motion.div>

        {/* Right — 1 col */}
        <motion.div variants={fadeUp} className="space-y-5">
          <SchedulePanel />
          <TaskList />
        </motion.div>
      </div>

      {/* CTA */}
      <motion.div variants={fadeUp}>
        <CTABanner />
      </motion.div>

      <Footer />
    </motion.div>
  )
}
