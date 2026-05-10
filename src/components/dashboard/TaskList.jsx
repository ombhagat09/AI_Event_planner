// src/components/dashboard/TaskList.jsx
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { tasks as initialTasks } from '../../constants/navItems'
import { Plus, Trash2, CheckCircle2 } from 'lucide-react'
import { Card, Badge, Button } from '../ui'

const priorityVariant = { high: 'red', medium: 'amber', low: 'slate' }
const priorityLabel   = { high: 'High', medium: 'Med', low: 'Low' }

function Checkbox({ checked, onToggle }) {
  return (
    <motion.button
      whileTap={{ scale: 0.82 }}
      onClick={onToggle}
      aria-checked={checked}
      role="checkbox"
      className={[
        'w-[18px] h-[18px] rounded-full border-2 flex-shrink-0',
        'flex items-center justify-center',
        'transition-all duration-150',
        checked
          ? 'bg-emerald-500 border-emerald-500 shadow-sm shadow-emerald-200'
          : 'border-slate-300 hover:border-emerald-400',
      ].join(' ')}
    >
      <AnimatePresence>
        {checked && (
          <motion.svg
            key="check"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            width="9" height="7" viewBox="0 0 9 7" fill="none"
          >
            <path d="M1 3.5L3.5 6L8 1" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

export default function TaskList() {
  const [tasks, setTasks]     = useState(initialTasks)
  const [newTask, setNewTask] = useState('')
  const [adding, setAdding]   = useState(false)
  const [newPriority, setNewPriority] = useState('medium')

  const toggle = (id) => setTasks((t) => t.map((tk) => tk.id === id ? { ...tk, done: !tk.done } : tk))
  const remove = (id) => setTasks((t) => t.filter((tk) => tk.id !== id))
  const cyclePriority = (id) => {
    const nextPriority = { low: 'medium', medium: 'high', high: 'low' }
    setTasks(t => t.map(tk => tk.id === id ? { ...tk, priority: nextPriority[tk.priority] } : tk))
  }
  const addTask = (e) => {
    e.preventDefault()
    const label = newTask.trim()
    if (!label) return
    setTasks((t) => [...t, { id: Date.now(), label, done: false, priority: newPriority }])
    setNewTask('')
    setNewPriority('medium')
    setAdding(false)
  }

  const doneCount = tasks.filter((t) => t.done).length
  const progress  = tasks.length ? (doneCount / tasks.length) * 100 : 0
  const allDone   = tasks.length > 0 && doneCount === tasks.length

  return (
    <Card className="p-5">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <div>
          <h2 className="text-sm font-bold text-slate-800">Task Checklist</h2>
          <p className="text-[11px] text-slate-400 mt-0.5 font-medium">
            <span className="font-bold text-emerald-600">{doneCount}</span>/{tasks.length} completed
          </p>
        </div>
        <Button
          variant={adding ? 'secondary' : 'primary'}
          size="sm"
          onClick={() => setAdding((v) => !v)}
          className="!px-2 !py-2"
          aria-label="Add task"
        >
          <motion.span animate={{ rotate: adding ? 45 : 0 }} transition={{ duration: 0.18 }}>
            <Plus size={14} strokeWidth={2.5} />
          </motion.span>
        </Button>
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mb-4">
        <motion.div
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-emerald-500 rounded-full"
        />
      </div>

      {/* Add-task form */}
      <AnimatePresence>
        {adding && (
          <motion.form
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 12 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            onSubmit={addTask}
            className="flex gap-2 overflow-hidden"
          >
            <input
              autoFocus
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              placeholder="Task description, then press Enter…"
              className={[
                'flex-1 h-8 text-xs bg-slate-50 border border-slate-200 rounded-xl',
                'px-3 placeholder:text-slate-400',
                'focus:outline-none focus:ring-2 focus:ring-emerald-300/60 focus:border-emerald-400',
                'transition-all duration-150',
              ].join(' ')}
            />
            <select
              value={newPriority}
              onChange={(e) => setNewPriority(e.target.value)}
              className="h-8 text-xs bg-slate-50 border border-slate-200 rounded-xl px-2 focus:outline-none focus:ring-2 focus:ring-emerald-300/60 transition-all duration-150"
            >
              <option value="low">Low</option>
              <option value="medium">Med</option>
              <option value="high">High</option>
            </select>
            <Button type="submit" variant="primary" size="sm">Add</Button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Task list */}
      <ul className="space-y-0.5" role="list">
        <AnimatePresence initial={false}>
          {tasks.map((task) => (
            <motion.li
              key={task.id}
              layout
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: 16, height: 0, paddingTop: 0, paddingBottom: 0 }}
              transition={{ duration: 0.22 }}
              role="listitem"
              className="flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-slate-50/80 transition-colors group"
            >
              <Checkbox checked={task.done} onToggle={() => toggle(task.id)} />

              <span className={`flex-1 text-xs leading-relaxed transition-all ${task.done ? 'line-through text-slate-400' : 'text-slate-700'}`}>
                {task.label}
              </span>

              <button
                onClick={() => cyclePriority(task.id)}
                className="hover:opacity-80 transition-opacity focus:outline-none"
                title="Click to change priority"
                type="button"
              >
                <Badge variant={priorityVariant[task.priority]}>{priorityLabel[task.priority]}</Badge>
              </button>

              <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={() => remove(task.id)}
                aria-label="Remove task"
                className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-slate-300 hover:text-red-400 hover:bg-red-50 transition-all duration-150"
              >
                <Trash2 size={12} />
              </motion.button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      {/* All done state */}
      <AnimatePresence>
        {allDone && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="mt-4 flex items-center justify-center gap-2 text-xs text-emerald-700 font-semibold bg-emerald-50 border border-emerald-100 py-3 rounded-xl"
          >
            <CheckCircle2 size={14} />
            All tasks done! 🎉
          </motion.div>
        )}
      </AnimatePresence>
    </Card>
  )
}
