import { Link } from 'react-router-dom'
import { siteName, footer } from '../data/content'

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white border-t-2 border-charcoal">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          <div className="md:col-span-5">
            <Link
              to="/"
              className="text-xl font-bold text-white hover:text-accent transition-colors duration-250"
            >
              {siteName}
            </Link>
            <p className="mt-4 text-white/70 text-sm leading-relaxed max-w-sm">
              {footer.tagline}
            </p>
          </div>
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-white/90 uppercase tracking-widest">
              Navigate
            </h3>
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2">
              {footer.links.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className="text-white/70 hover:text-accent text-sm font-medium transition-colors duration-250"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-white/50 text-sm leading-relaxed">
              {footer.note}
            </p>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} {siteName}. Placeholder site for approval.
          </p>
        </div>
      </div>
    </footer>
  )
}
