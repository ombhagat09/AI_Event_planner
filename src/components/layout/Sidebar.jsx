// src/components/layout/Sidebar.jsx
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, CalendarDays, Sparkles, Clock, BarChart3,
  CheckSquare, CalendarClock, Settings, X, Zap, ChevronRight, ArrowUpRight,
} from 'lucide-react'
import { navItems } from '../../constants/navItems'

const iconMap = {
  LayoutDashboard, CalendarDays, Sparkles, Clock, BarChart3,
  CheckSquare, CalendarClock, Settings,
}

/* ── NavItem ────────────────────────────────────────── */
function NavItem({ item, active, onClick }) {
  const Icon = iconMap[item.icon]
  return (
    <motion.button
      whileHover={active ? {} : { x: 2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={[
        'w-full flex items-center justify-between px-3 py-2.5 rounded-xl',
        'transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400',
        active
          ? 'bg-emerald-50 shadow-sm shadow-emerald-100'
          : 'text-slate-500 hover:bg-slate-50/80 hover:text-slate-700',
      ].join(' ')}
    >
      <div className="flex items-center gap-3">
        <div className={[
          'w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-150',
          active ? 'bg-emerald-100' : 'group-hover:bg-slate-100',
        ].join(' ')}>
          {Icon && (
            <Icon
              size={15}
              strokeWidth={active ? 2.2 : 1.8}
              className={active ? 'text-emerald-600' : 'text-slate-400'}
            />
          )}
        </div>
        <span className={`text-sm font-medium leading-none ${active ? 'text-emerald-700' : 'text-slate-600'}`}>
          {item.label}
        </span>
      </div>
      {active && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 24 }}
        >
          <ChevronRight size={13} className="text-emerald-400" />
        </motion.div>
      )}
    </motion.button>
  )
}

/* ── SidebarContent ─────────────────────────────────── */
function SidebarContent({ activeTab, setActiveTab, isMobile, onClose }) {
  const go = (id) => { setActiveTab(id); if (isMobile) onClose() }

  return (
    <div
      className="flex flex-col h-full bg-white border-r border-slate-100 w-64"
      style={{ boxShadow: '2px 0 16px 0 rgb(0 0 0 / .04)' }}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <motion.div
            whileHover={{ rotate: 12, scale: 1.08 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow-md shadow-emerald-200/70 flex-shrink-0"
          >
            <Zap size={17} className="text-white" fill="white" />
          </motion.div>
          <div>
            <p className="text-sm font-extrabold text-slate-800 leading-none tracking-tight">Lumina</p>
            <p className="text-[10px] text-emerald-600 font-semibold tracking-widest uppercase mt-1">Event Logic</p>
          </div>
        </div>
        {isMobile && (
          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-400"
          >
            <X size={15} />
          </motion.button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 overflow-y-auto">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest px-3 mb-2">
          Main Menu
        </p>
        <div className="space-y-0.5 mb-5">
          {navItems.slice(0, 6).map((item) => (
            <NavItem key={item.id} item={item} active={activeTab === item.id} onClick={() => go(item.id)} />
          ))}
        </div>

        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest px-3 mb-2">
          System
        </p>
        <div className="space-y-0.5">
          {navItems.slice(6).map((item) => (
            <NavItem key={item.id} item={item} active={activeTab === item.id} onClick={() => go(item.id)} />
          ))}
        </div>
      </nav>

      {/* Pro upsell */}
      <div className="mx-3 mb-3 bg-emerald-500 rounded-xl px-4 py-3.5 relative overflow-hidden">
        <div className="absolute -top-4 -right-4 w-16 h-16 bg-emerald-400/25 rounded-full" />
        <div className="absolute -bottom-5 -left-5 w-20 h-20 bg-emerald-600/20 rounded-full" />
        <p className="text-xs font-extrabold text-white relative z-10 leading-none">Unlock Pro</p>
        <p className="text-[11px] text-emerald-100 mt-1 relative z-10 leading-snug">
          Unlimited AI + analytics
        </p>
        <button className="mt-2.5 flex items-center gap-1 text-[10px] font-bold text-emerald-600 bg-white px-2.5 py-1 rounded-lg hover:bg-emerald-50 transition-colors relative z-10">
          Upgrade <ArrowUpRight size={10} />
        </button>
      </div>

      {/* User */}
      <div className="px-3 pb-4 pt-3 border-t border-slate-100">
        <motion.button
          whileHover={{ backgroundColor: '#f8fafc' }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-left"
        >
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-emerald-200 flex-shrink-0">
            OB
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-800 truncate leading-tight">Om Bhagat</p>
            <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">Event Director · Pro</p>
          </div>
          <span className="w-2 h-2 bg-emerald-400 rounded-full flex-shrink-0" title="Online" />
        </motion.button>
      </div>
    </div>
  )
}

/* ── Sidebar (export) ───────────────────────────────── */
export default function Sidebar({ isOpen, isMobile, onClose, activeTab, setActiveTab }) {
  const props = { activeTab, setActiveTab, isMobile, onClose }

  if (isMobile) {
    return (
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              key="overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/30 z-40 backdrop-blur-[2px]"
              onClick={onClose}
            />
            <motion.aside
              key="sidebar"
              initial={{ x: -270 }}
              animate={{ x: 0 }}
              exit={{ x: -270 }}
              transition={{ type: 'spring', stiffness: 320, damping: 30 }}
              className="fixed left-0 top-0 bottom-0 z-50"
            >
              <SidebarContent {...props} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    )
  }

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.aside
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 256, opacity: 1 }}
          exit={{ width: 0, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 28 }}
          className="flex-shrink-0 overflow-hidden"
        >
          <SidebarContent {...props} />
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
