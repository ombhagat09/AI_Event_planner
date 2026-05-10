// src/components/ui/SectionHeader.jsx
/**
 * Consistent section title + optional action link
 *
 * Usage:
 *   <SectionHeader title="Upcoming Events" action="View all →" onAction={() => {}} />
 */
export default function SectionHeader({ title, subtitle, action, onAction, className = '' }) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div>
        <h2 className="text-sm font-bold text-slate-700 tracking-tight">{title}</h2>
        {subtitle && <p className="text-[11px] text-slate-400 mt-0.5 font-medium">{subtitle}</p>}
      </div>
      {action && (
        <button
          onClick={onAction}
          className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 transition-colors focus-visible:outline-none focus-visible:underline"
        >
          {action}
        </button>
      )}
    </div>
  )
}
