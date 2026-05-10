// src/components/ui/EmptyState.jsx
/**
 * Consistent empty-state slot
 */
export default function EmptyState({ emoji = '📭', message = 'Nothing here yet', className = '' }) {
  return (
    <div className={`flex flex-col items-center justify-center py-6 text-center ${className}`}>
      <span className="text-2xl mb-2 select-none">{emoji}</span>
      <p className="text-xs text-slate-400 font-medium">{message}</p>
    </div>
  )
}
