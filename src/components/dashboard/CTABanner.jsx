// src/components/dashboard/CTABanner.jsx
import { motion } from 'framer-motion'
import { Rocket, Sparkles, ArrowRight, Shield, Zap } from 'lucide-react'
import { Card, Button } from '../ui'

const perks = [
  { icon: Sparkles, text: 'Unlimited AI' },
  { icon: Zap,      text: 'Advanced analytics' },
  { icon: Shield,   text: 'White-label portals' },
]

export default function CTABanner() {
  return (
    <Card className="p-6 relative overflow-hidden">
      {/* Decorative right gradient */}
      <div className="absolute right-0 top-0 bottom-0 w-72 bg-gradient-to-l from-emerald-50/70 to-transparent pointer-events-none" />
      <div className="absolute right-10 top-5 w-16 h-16 bg-emerald-100/30 rounded-full pointer-events-none" />
      <div className="absolute right-24 bottom-3 w-10 h-10 bg-emerald-50 rounded-full pointer-events-none" />

      <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
        {/* Left */}
        <div className="flex items-start gap-4">
          <motion.div
            animate={{ rotate: [0, -9, 9, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 6 }}
            className="w-11 h-11 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0"
          >
            <Rocket size={20} className="text-emerald-600" />
          </motion.div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-800 tracking-tight">Upgrade to Lumina Pro</h3>
            <p className="text-xs text-slate-500 mt-1 mb-3 max-w-xs leading-relaxed">
              Scale your event operations with enterprise-grade AI, deep analytics, and white-label tools.
            </p>
            <div className="flex flex-wrap gap-4">
              {perks.map(({ icon: Icon, text }) => (
                <span key={text} className="flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                  <Icon size={12} className="text-emerald-500" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button className="text-xs text-slate-400 hover:text-slate-600 transition-colors font-medium">
            Learn more
          </button>
          <Button variant="primary" size="md" icon={Sparkles} iconRight={ArrowRight}>
            Upgrade Now
          </Button>
        </div>
      </div>
    </Card>
  )
}
