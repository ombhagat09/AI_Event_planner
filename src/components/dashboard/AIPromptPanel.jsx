// src/components/dashboard/AIPromptPanel.jsx
import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Sparkles, Send, Lightbulb, ChevronUp, Bot, ThumbsUp,
  ThumbsDown, Copy, RefreshCw, CheckCircle2, Trash2, RotateCcw,
} from 'lucide-react'
import { Card, Badge } from '../ui'
import { getAIResponse, getSuggestions, actionConfig } from '../../constants/aiMockData'

// ─── Quick prompt chips ───────────────────────────────────────────────────────
const quickPrompts = [
  { emoji: '🗓️', label: 'Plan a 200-person product launch' },
  { emoji: '🎤', label: 'Find keynote speakers for June' },
  { emoji: '📊', label: 'Optimize event timeline' },
  { emoji: '🌍', label: 'Hybrid event setup guide' },
  { emoji: '💰', label: 'Budget optimization tips' },
]

// ─── Toast component ─────────────────────────────────────────────────────────
function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2400)
    return () => clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -8, scale: 0.95 }}
      transition={{ duration: 0.22 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-slate-800 text-white text-xs font-medium px-4 py-2.5 rounded-xl shadow-xl"
    >
      <CheckCircle2 size={13} className="text-emerald-400 flex-shrink-0" />
      {message}
    </motion.div>
  )
}

// ─── Action Button ────────────────────────────────────────────────────────────
const colorMap = {
  emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100',
  sky:     'bg-sky-50 text-sky-700 border-sky-200 hover:bg-sky-100',
  violet:  'bg-violet-50 text-violet-700 border-violet-200 hover:bg-violet-100',
  amber:   'bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100',
  slate:   'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100',
}

function ActionButton({ label, onToast }) {
  const cfg = actionConfig[label] ?? { icon: '⚡', color: 'slate', toast: 'Done!' }
  const cls = colorMap[cfg.color] ?? colorMap.slate
  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.94 }}
      onClick={() => onToast(cfg.toast)}
      className={`flex items-center gap-1.5 text-[11px] font-semibold border px-2.5 py-1.5 rounded-lg transition-colors duration-150 ${cls}`}
    >
      <span>{cfg.icon}</span>
      {label}
    </motion.button>
  )
}

// ─── AI Response Bubble ──────────────────────────────────────────────────────
function ResponseBubble({ msg, onToast }) {
  const [liked, setLiked]   = useState(null) // null | 'up' | 'down'
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    const text = [
      msg.data.summary,
      ...msg.data.insights.map((i) => `${i.label}: ${i.value}`),
    ].join('\n')
    navigator.clipboard.writeText(text).catch(() => {})
    setCopied(true)
    onToast('Copied to clipboard!')
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32 }}
      className="bg-white rounded-2xl border border-emerald-100 overflow-hidden shadow-sm"
    >
      {/* Bubble header */}
      <div className="flex items-center gap-2 px-4 pt-3.5 pb-2 border-b border-emerald-50">
        <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center flex-shrink-0">
          <Bot size={11} className="text-emerald-600" />
        </div>
        <span className="text-xs font-bold text-emerald-700 flex-1">Lumina AI</span>
        <span className="text-[10px] text-slate-400">{msg.time}</span>

        {/* Copy */}
        <motion.button
          whileTap={{ scale: 0.88 }}
          onClick={handleCopy}
          title="Copy response"
          className="p-1 rounded-md text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 transition-colors"
        >
          {copied
            ? <CheckCircle2 size={12} className="text-emerald-500" />
            : <Copy size={12} />}
        </motion.button>
      </div>

      {/* Summary */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-xs font-semibold text-slate-700 mb-2.5">{msg.data.summary}</p>

        {/* Insight rows */}
        <div className="space-y-1.5 mb-3">
          {msg.data.insights.map((ins, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 + 0.1 }}
              className="flex items-start gap-2.5 bg-slate-50/80 rounded-xl px-3 py-2"
            >
              <span className="text-base leading-none mt-0.5">{ins.icon}</span>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">{ins.label}</span>
                <span className="text-xs text-slate-700 leading-relaxed">{ins.value}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {msg.data.actions.map((action) => (
            <ActionButton key={action} label={action} onToast={onToast} />
          ))}
        </div>

        {/* Feedback */}
        <div className="flex items-center gap-2 pb-3 border-t border-slate-50 pt-2.5">
          <span className="text-[10px] text-slate-400 mr-1">Was this helpful?</span>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => { setLiked('up'); onToast('Thanks for the feedback! 👍') }}
            className={`p-1 rounded-md transition-colors ${liked === 'up' ? 'text-emerald-600 bg-emerald-50' : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'}`}
          >
            <ThumbsUp size={11} />
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.85 }}
            onClick={() => { setLiked('down'); onToast('Got it — we\'ll improve this!') }}
            className={`p-1 rounded-md transition-colors ${liked === 'down' ? 'text-red-500 bg-red-50' : 'text-slate-400 hover:text-red-500 hover:bg-red-50'}`}
          >
            <ThumbsDown size={11} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

// ─── User Bubble ─────────────────────────────────────────────────────────────
function UserBubble({ msg }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.22 }}
      className="flex justify-end"
    >
      <div className="max-w-[85%] bg-emerald-500 text-white text-xs rounded-2xl rounded-br-sm px-3.5 py-2.5 shadow-sm shadow-emerald-200">
        <p className="leading-relaxed">{msg.text}</p>
        <p className="text-[10px] text-emerald-200 mt-1 text-right">{msg.time}</p>
      </div>
    </motion.div>
  )
}

// ─── Loading skeleton ─────────────────────────────────────────────────────────
function ThinkingBubble() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      className="bg-white rounded-2xl border border-emerald-100 p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
          <Sparkles size={13} className="text-emerald-500" />
        </motion.div>
        <span className="text-xs font-medium text-emerald-600">Lumina AI is thinking…</span>
        <motion.span
          animate={{ opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
          className="flex gap-0.5 ml-1"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1 h-1 rounded-full bg-emerald-400 inline-block"
              style={{ animationDelay: `${i * 0.15}s` }}
            />
          ))}
        </motion.span>
      </div>
      <div className="space-y-2">
        {[92, 72, 50].map((w, i) => (
          <div key={i} className="h-2 rounded-full shimmer" style={{ width: `${w}%` }} />
        ))}
      </div>
    </motion.div>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function AIPromptPanel() {
  const [prompt, setPrompt]           = useState('')
  const [messages, setMessages]       = useState([])          // { role, text?, data?, time }
  const [loading, setLoading]         = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(true)
  const [suggestions, setSuggestions] = useState(() => getSuggestions('default', 4))
  const [toast, setToast]             = useState(null)
  const [charCount, setCharCount]     = useState(0)
  const scrollRef = useRef(null)
  const textareaRef = useRef(null)

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading])

  const showToast = useCallback((msg) => setToast(msg), [])

  const refreshSuggestions = () => {
    const lastAIMsg = [...messages].reverse().find((m) => m.role === 'ai')
    const key = lastAIMsg?.data?.suggestionKey ?? 'default'
    setSuggestions(getSuggestions(key, 4))
  }

  const clearHistory = () => {
    setMessages([])
    setSuggestions(getSuggestions('default', 4))
  }

  const submit = useCallback((text = prompt) => {
    const t = text.trim()
    if (!t || loading) return

    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

    // Add user message
    setMessages((prev) => [...prev, { role: 'user', text: t, time }])
    setPrompt('')
    setCharCount(0)
    setLoading(true)

    // Simulate AI thinking delay (1.4s–2s)
    const delay = 1400 + Math.random() * 600
    setTimeout(() => {
      const aiData = getAIResponse(t)
      const aiTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      setMessages((prev) => [...prev, { role: 'ai', data: aiData, time: aiTime }])
      setSuggestions(getSuggestions(aiData.suggestionKey, 4))
      setLoading(false)
    }, delay)
  }, [prompt, loading])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit()
  }

  const handleChange = (e) => {
    setPrompt(e.target.value)
    setCharCount(e.target.value.length)
  }

  return (
    <>
      {/* Toast Portal */}
      <AnimatePresence>
        {toast && <Toast key={toast} message={toast} onDone={() => setToast(null)} />}
      </AnimatePresence>

      <Card variant="ai" className="p-5 relative overflow-hidden flex flex-col" style={{ minHeight: 420 }}>
        {/* Decorative blobs */}
        <div className="absolute -top-14 -right-14 w-44 h-44 bg-emerald-100/40 rounded-full pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-emerald-50/60 rounded-full pointer-events-none" />

        {/* ── Header ── */}
        <div className="relative flex items-center justify-between mb-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <motion.div
              animate={{ rotate: [0, 8, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
              className="w-9 h-9 bg-emerald-500 rounded-xl flex items-center justify-center shadow-md shadow-emerald-200/60 flex-shrink-0"
            >
              <Sparkles size={16} className="text-white" />
            </motion.div>
            <div>
              <p className="text-sm font-bold text-slate-800 leading-tight">AI Event Planner</p>
              <p className="text-[11px] text-emerald-600 font-medium mt-0.5">Powered by Lumina AI</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {messages.length > 0 && (
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={clearHistory}
                title="Clear conversation"
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
              >
                <Trash2 size={13} />
              </motion.button>
            )}
            <Badge variant="emerald" dot pulse>Active</Badge>
          </div>
        </div>

        {/* ── Quick-prompt chips ── */}
        <div className="relative flex flex-wrap gap-1.5 mb-3 flex-shrink-0">
          {quickPrompts.map((q, i) => (
            <motion.button
              key={i}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 + 0.1 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => submit(q.label)}
              disabled={loading}
              className="text-[11px] font-medium bg-white/80 border border-emerald-100 text-slate-600 hover:border-emerald-300 hover:text-emerald-700 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed px-2.5 py-1 rounded-lg transition-all duration-150 backdrop-blur-sm"
            >
              {q.emoji} {q.label}
            </motion.button>
          ))}
        </div>

        {/* ── Chat thread ── */}
        {messages.length > 0 && (
          <div
            ref={scrollRef}
            className="relative flex flex-col gap-3 mb-4 max-h-[340px] overflow-y-auto pr-1"
          >
            {messages.map((msg, i) =>
              msg.role === 'user'
                ? <UserBubble key={i} msg={msg} />
                : <ResponseBubble key={i} msg={msg} onToast={showToast} />
            )}
            <AnimatePresence>
              {loading && <ThinkingBubble />}
            </AnimatePresence>
          </div>
        )}

        {/* Empty state — show when no messages and not loading */}
        {messages.length === 0 && !loading && (
          <div className="relative flex-1 flex items-center justify-center mb-4">
            <div className="text-center">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-3"
              >
                <Bot size={22} className="text-emerald-500" />
              </motion.div>
              <p className="text-sm font-semibold text-slate-600">Ask Lumina AI anything</p>
              <p className="text-xs text-slate-400 mt-1 max-w-[220px] mx-auto leading-relaxed">
                Type a question or pick a quick prompt above to get AI-powered event suggestions
              </p>
            </div>
          </div>
        )}

        {/* ── Input area ── */}
        <div className="relative flex-shrink-0 mb-4">
          <textarea
            ref={textareaRef}
            value={prompt}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            rows={3}
            maxLength={400}
            disabled={loading}
            placeholder="Describe your event and ask AI for a plan… (Ctrl+Enter to submit)"
            className={[
              'w-full resize-none text-sm bg-white border border-emerald-100 rounded-xl',
              'px-4 py-3 pr-14 leading-relaxed',
              'placeholder:text-slate-400 text-slate-700',
              'focus:outline-none focus:ring-2 focus:ring-emerald-300/60 focus:border-emerald-400',
              'disabled:opacity-60 disabled:cursor-not-allowed',
              'transition-all duration-200',
            ].join(' ')}
          />
          {/* Char count */}
          {charCount > 0 && (
            <span className="absolute left-4 bottom-3 text-[10px] text-slate-400">
              {charCount}/400
            </span>
          )}
          {/* Send button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => submit()}
            disabled={!prompt.trim() || loading}
            className="absolute right-3 bottom-3 p-2 bg-emerald-500 hover:bg-emerald-600 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-lg transition-colors shadow-sm"
          >
            {loading
              ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}>
                  <RefreshCw size={13} />
                </motion.div>
              : <Send size={13} />
            }
          </motion.button>
        </div>

        {/* ── Smart Suggestions ── */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => setShowSuggestions((v) => !v)}
            className="flex items-center justify-between w-full mb-2 focus-visible:outline-none group"
          >
            <span className="flex items-center gap-1.5 text-xs font-bold text-slate-600 group-hover:text-emerald-700 transition-colors">
              <Lightbulb size={12} className="text-amber-500" />
              Smart Suggestions
              {messages.length > 0 && (
                <span className="text-[10px] text-emerald-500 font-medium ml-1">· context-aware</span>
              )}
            </span>
            <div className="flex items-center gap-1">
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={(e) => { e.stopPropagation(); refreshSuggestions() }}
                title="Refresh suggestions"
                className="p-0.5 rounded text-slate-300 hover:text-emerald-500 transition-colors"
              >
                <RotateCcw size={11} />
              </motion.button>
              <motion.span animate={{ rotate: showSuggestions ? 0 : 180 }} transition={{ duration: 0.2 }}>
                <ChevronUp size={13} className="text-slate-400" />
              </motion.span>
            </div>
          </button>

          <AnimatePresence>
            {showSuggestions && (
              <motion.ul
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="space-y-1.5 overflow-hidden"
              >
                {suggestions.map((s, i) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => !loading && submit(s)}
                    className={`flex items-start gap-2.5 text-xs text-slate-600 bg-white/70 backdrop-blur-sm px-3 py-2.5 rounded-xl border border-transparent hover:border-emerald-200 hover:text-emerald-700 hover:bg-white transition-all duration-150 group ${loading ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}`}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-[5px] flex-shrink-0 group-hover:bg-emerald-600 transition-colors" />
                    <span className="leading-relaxed">{s}</span>
                  </motion.li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
      </Card>
    </>
  )
}
