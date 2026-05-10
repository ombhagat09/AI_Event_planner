// src/components/layout/Navbar.jsx
import { Menu, Bell, Search, Plus, ChevronDown, AlertCircle, CalendarDays, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../ui'
import NotificationsDropdown from './NotificationsDropdown'
import ProfileDropdown from './ProfileDropdown'

const MOCK_NOTIFICATIONS = [
  {
    id: 'n1',
    type: 'alert',
    title: 'High priority task added',
    message: 'Om Bhagat added "Finalise keynote speakers" as a High priority task.',
    time: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    read: false,
    icon: AlertCircle,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
  },
  {
    id: 'n2',
    type: 'event',
    title: 'New event created',
    message: 'Tech Summit 2026 was just added to your schedule.',
    time: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    read: false,
    icon: CalendarDays,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
  {
    id: 'n3',
    type: 'ai',
    title: 'AI Insights Ready',
    message: 'Lumina AI has generated 3 new suggestions for your upcoming Product Launch Gala.',
    time: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    read: true,
    icon: Sparkles,
    color: 'text-violet-500',
    bg: 'bg-violet-50',
  },
]

export default function Navbar({ onMenuClick, onNewEvent, onNavigate }) {
  const [focused, setFocused] = useState(false)
  const [showNotifications, setShowNotifications] = useState(false)
  const [showProfile, setShowProfile] = useState(false)
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS)

  const unreadCount = notifications.filter(n => !n.read).length

  const handleMarkAsRead = (id) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }

  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const handleRemove = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id))
  }

  return (
    <header className="h-14 bg-white border-b border-slate-100 px-4 md:px-6 flex items-center gap-3 sticky top-0 z-30"
      style={{ boxShadow: '0 1px 0 0 #f1f5f9' }}
    >
      {/* Hamburger */}
      <Button variant="ghost" size="sm" onClick={onMenuClick} aria-label="Toggle sidebar"
        className="!px-2 !py-2 flex-shrink-0"
      >
        <Menu size={18} />
      </Button>

      {/* Breadcrumb */}
      <nav aria-label="breadcrumb" className="hidden md:flex items-center gap-1.5 text-xs flex-shrink-0">
        <span className="text-emerald-600 font-semibold">Lumina</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-600 font-medium">Dashboard</span>
      </nav>

      {/* Search */}
      <div className={`relative flex-1 max-w-xs transition-[max-width] duration-300 ${focused ? 'max-w-sm' : ''} hidden sm:block`}>
        <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
        <input
          type="search"
          placeholder="Search events, tasks, venues…"
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={[
            'w-full h-8 pl-8 pr-4 text-xs',
            'bg-slate-50 border border-slate-200 rounded-xl',
            'placeholder:text-slate-400 text-slate-700',
            'transition-all duration-200',
            'focus:outline-none focus:ring-2 focus:ring-emerald-300/60 focus:border-emerald-400 focus:bg-white',
          ].join(' ')}
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 ml-auto">
        <Button
          variant="primary"
          size="sm"
          icon={Plus}
          onClick={onNewEvent}
          className="hidden sm:inline-flex"
        >
          New Event
        </Button>

        {/* Bell */}
        <div className="relative">
          <button
            data-bell-btn="true"
            onClick={() => {
              setShowNotifications(prev => !prev)
              setShowProfile(false)
            }}
            aria-label="Notifications"
            className="relative h-8 w-8 flex items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors"
          >
            <Bell size={17} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-emerald-500 rounded-full ring-2 ring-white pulse-dot" />
            )}
          </button>

          <NotificationsDropdown 
            isOpen={showNotifications} 
            onClose={() => setShowNotifications(false)}
            notifications={notifications}
            onMarkAsRead={handleMarkAsRead}
            onMarkAllAsRead={handleMarkAllAsRead}
            onRemove={handleRemove}
          />
        </div>

        <div className="w-px h-5 bg-slate-200 hidden sm:block mx-1" />

        {/* Avatar */}
        <div className="relative">
          <button 
            data-profile-btn="true"
            onClick={() => {
              setShowProfile(prev => !prev)
              setShowNotifications(false)
            }}
            className="flex items-center gap-2 h-8 pl-1 pr-2 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <span className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center text-white text-[10px] font-bold shadow-sm flex-shrink-0">
              OB
            </span>
            <span className="hidden sm:block text-left leading-tight">
              <span className="block text-xs font-semibold text-slate-700">Om</span>
              <span className="block text-[10px] text-slate-400">Pro</span>
            </span>
            <ChevronDown size={12} className="text-slate-400 hidden sm:block" />
          </button>

          <ProfileDropdown 
            isOpen={showProfile} 
            onClose={() => setShowProfile(false)} 
            onNavigate={onNavigate} 
          />
        </div>
      </div>
    </header>
  )
}
