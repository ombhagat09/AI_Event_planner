import { useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Settings, LogOut } from 'lucide-react'

export default function ProfileDropdown({ isOpen, onClose, onNavigate }) {
  const dropdownRef = useRef(null)

  // Close on outside click
  useEffect(() => {
    if (!isOpen) return
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        // Also ensure it's not the profile button itself
        if (!e.target.closest('[data-profile-btn="true"]')) {
          onClose()
        }
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [isOpen, onClose])

  const menuItems = [
    { label: 'My Profile', icon: User, action: () => onNavigate('settings') },
    { label: 'Settings', icon: Settings, action: () => onNavigate('settings') },
    { label: 'Log out', icon: LogOut, action: () => { console.log('Logout clicked'); alert('Logout clicked!') }, danger: true },
  ]

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={dropdownRef}
          initial={{ opacity: 0, y: 10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.95 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden"
          style={{ boxShadow: '0 20px 40px -8px rgb(0 0 0 / .15)' }}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/50 flex flex-col">
            <span className="text-sm font-bold text-slate-800">Om Bhagat</span>
            <span className="text-[11px] font-medium text-slate-500">om@lumina.ai</span>
          </div>

          <div className="p-2">
            {menuItems.map((item, idx) => {
              const Icon = item.icon
              return (
                <button
                  key={idx}
                  onClick={() => { item.action(); onClose(); }}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 text-xs font-semibold rounded-xl transition-colors ${
                    item.danger 
                      ? 'text-red-600 hover:bg-red-50 mt-1 pt-2.5 border-t border-slate-50' 
                      : 'text-slate-600 hover:bg-slate-50 hover:text-emerald-700'
                  }`}
                >
                  <Icon size={14} className={item.danger ? 'text-red-500' : 'text-slate-400'} />
                  {item.label}
                </button>
              )
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
