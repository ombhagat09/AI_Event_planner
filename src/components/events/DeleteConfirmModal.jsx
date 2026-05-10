// src/components/events/DeleteConfirmModal.jsx
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle } from 'lucide-react'
import { Button } from '../ui'

export default function DeleteConfirmModal({ isOpen, event, onConfirm, onCancel }) {
  return (
    <AnimatePresence>
      {isOpen && event && (
        <>
          <motion.div
            key="overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/50 z-[60] backdrop-blur-[2px]"
            onClick={onCancel}
          />
          <motion.div
            key="dialog"
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1,    y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 8 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-sm pointer-events-auto p-6"
              style={{ boxShadow: '0 20px 60px -8px rgb(0 0 0 / .20)' }}
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <AlertTriangle size={18} className="text-red-500" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-800">Delete Event?</h3>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    <span className="font-semibold text-slate-700">"{event.title}"</span> will be
                    permanently deleted. This action cannot be undone.
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-end gap-3">
                <button
                  onClick={onCancel}
                  className="text-sm text-slate-400 hover:text-slate-600 transition-colors font-medium"
                >
                  Cancel
                </button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={onConfirm}
                  className="!border-red-200 !bg-red-500 !text-white hover:!bg-red-600"
                >
                  Delete Event
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
