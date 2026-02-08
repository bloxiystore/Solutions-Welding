import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { siteName, footer } from '../../data/content'

export default function ModernFooter() {
  return (
    <footer className="relative bg-charcoal border-t border-white/10 pt-16 pb-8 px-6 md:px-10">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-12 max-w-7xl mx-auto">
        <div>
          <Link to="/" className="text-2xl font-display font-semibold uppercase tracking-wider text-white hover:text-accent transition-colors">
            {siteName}
          </Link>
          <p className="mt-3 text-white/50 text-sm max-w-xs">{footer.tagline}</p>
        </div>
        <nav>
          <ul className="flex flex-wrap gap-x-10 gap-y-2">
            {footer.links.map(({ label, path }) => (
              <li key={path}>
                <Link to={path} className="text-sm text-white/60 hover:text-white uppercase tracking-widest transition-colors">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <motion.p
        className="mt-12 text-white/30 text-xs uppercase tracking-widest max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        © {new Date().getFullYear()} {siteName} — {footer.note}
      </motion.p>
    </footer>
  )
}
