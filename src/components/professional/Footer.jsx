import { Link } from 'react-router-dom'
import { siteName, footer } from '../../data/content'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <Link to="/" className="text-lg font-bold text-white hover:text-accent transition-colors">
              {siteName}
            </Link>
            <p className="mt-3 text-white/70 text-sm leading-relaxed">{footer.tagline}</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold text-white/90 uppercase tracking-wider">Navigate</h3>
            <ul className="mt-4 space-y-2">
              {footer.links.map(({ label, path }) => (
                <li key={path}>
                  <Link to={path} className="text-white/70 hover:text-accent text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-white/50 text-sm leading-relaxed">{footer.note}</p>
          </div>
        </div>
        <div className="mt-12 pt-6 border-t border-white/10">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} {siteName}. Placeholder site for approval.
          </p>
        </div>
      </div>
    </footer>
  )
}
