import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bell, Check, X } from 'lucide-react'
import { formatDate } from '../../utils/formatters'

export default function NotificationsDropdown({ 
  isOpen, 
  onClose,
  notifications,
  onMarkAsRead,
  onRemove,
  onMarkAllAsRead
}) {
  const dropdownRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        // Also ensure it's not the bell button
        if (!e.target.closest('[data-bell-btn="true"]')) {
          onClose()
        }
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [isOpen, onClose])

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dropdownRef}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden"
          style={{ boxShadow: '0 20px 40px -8px rgb(0 0 0 / .15)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-slate-800">Notifications</h3>
              {unreadCount > 0 && (
                <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={onMarkAllAsRead}
                className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 transition-colors focus-visible:outline-none"
              >
                Mark all read
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-[400px] overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="px-4 py-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mb-3">
                  <Bell size={20} className="text-slate-300" />
                </div>
                <p className="text-sm font-medium text-slate-600 mb-1">All caught up!</p>
                <p className="text-xs text-slate-400">You have no new notifications.</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-50">
                {notifications.map(n => {
                  const Icon = n.icon
                  return (
                    <motion.div
                      layout
                      key={n.id}
                      className={`relative flex gap-3 p-4 hover:bg-slate-50 transition-colors group ${!n.read ? 'bg-emerald-50/30' : ''}`}
                    >
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${n.bg}`}>
                        <Icon size={16} className={n.color} />
                      </div>
                      
                      <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onMarkAsRead(n.id)}>
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <p className={`text-xs font-bold leading-tight truncate ${!n.read ? 'text-slate-800' : 'text-slate-600'}`}>
                            {n.title}
                          </p>
                          <span className="text-[10px] font-medium text-slate-400 whitespace-nowrap">
                            {formatDate(n.time)}
                          </span>
                        </div>
                        <p className={`text-[11px] leading-relaxed ${!n.read ? 'text-slate-600' : 'text-slate-500'}`}>
                          {n.message}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col items-center justify-start gap-2 ml-1 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">
                        {!n.read && (
                          <button
                            onClick={(e) => { e.stopPropagation(); onMarkAsRead(n.id); }}
                            className="p-1 rounded hover:bg-emerald-100 text-emerald-600 transition-colors"
                            title="Mark as read"
                          >
                            <Check size={12} strokeWidth={3} />
                          </button>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); onRemove(n.id); }}
                          className="p-1 rounded hover:bg-red-100 text-red-500 transition-colors"
                          title="Remove"
                        >
                          <X size={12} strokeWidth={2.5} />
                        </button>
                      </div>

                      {!n.read && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-emerald-400 rounded-r-full" />
                      )}
                    </motion.div>
                  )
                })}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
