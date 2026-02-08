import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { siteName, navLinks } from '../../data/content'
import ThemeToggle from '../ThemeToggle'

export default function ModernNav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-charcoal/80 backdrop-blur-md border-b border-white/10">
      <div className="flex items-center justify-between h-20 px-6 md:px-10">
        <Link
          to="/"
          className="text-white text-xl font-display font-semibold uppercase tracking-wider hover:opacity-80 transition-opacity"
        >
          {siteName}
        </Link>
        <div className="flex items-center gap-6">
          <nav className="hidden md:block">
            <ul className="flex items-center gap-8">
              {navLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    className={`text-sm font-medium uppercase tracking-widest transition-opacity ${
                      isActive(path) ? 'text-white opacity-100' : 'text-white/70 hover:opacity-100'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle variant="minimal" />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="md:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 text-white"
            aria-label="Menu"
          >
            <span className="w-5 h-px bg-current block" />
            <span className="w-5 h-px bg-current block" />
            <span className="w-5 h-px bg-current block" />
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            className="md:hidden fixed inset-0 top-20 bg-charcoal z-40 p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="space-y-6">
              {navLinks.map(({ label, path }) => (
                <li key={path}>
                  <Link
                    to={path}
                    onClick={() => setOpen(false)}
                    className={`block text-2xl font-display font-semibold uppercase tracking-wider ${
                      isActive(path) ? 'text-white' : 'text-white/80'
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
