import { Link } from 'react-router-dom'
import { siteName, footer } from '../../data/content'

export default function ProFooter() {
  return (
    <footer className="bg-charcoal text-white border-t-2 border-accent">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="text-xl font-bold text-white hover:text-accent transition-colors tracking-tight">
              {siteName}
            </Link>
            <p className="mt-3 text-white/70 text-sm leading-relaxed">{footer.tagline}</p>
          </div>
          <div>
            <h3 className="text-xs font-bold text-white/90 uppercase tracking-widest">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {footer.links.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="text-sm text-white/70 hover:text-accent transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white/60 text-sm leading-relaxed">{footer.note}</p>
          </div>
        </div>
        <div className="mt-14 pt-8 border-t border-white/10">
          <p className="text-white/50 text-xs">© {new Date().getFullYear()} {siteName}. Placeholder site for approval.</p>
        </div>
      </div>
    </footer>
  )
}
