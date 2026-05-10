// src/components/dashboard/Footer.jsx
export default function Footer() {
  return (
    <footer className="mt-8 border-t border-slate-100 pt-6 pb-8 px-1">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="text-xs text-slate-400">
          © 2026 Lumina Event Logic · Built with AI-powered intelligence
        </p>
        <div className="flex items-center gap-5">
          {['Privacy Policy', 'Terms of Service', 'Support', 'API Docs'].map((link) => (
            <a key={link} href="#" className="text-xs text-slate-400 hover:text-emerald-600 transition-colors">
              {link}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
