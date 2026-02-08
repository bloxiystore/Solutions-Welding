import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { siteName, navLinks } from '../data/content'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-off-white/95 backdrop-blur-sm border-b-2 border-charcoal/10">
      <nav className="max-w-6xl mx-auto px-5 md:px-8" aria-label="Main navigation">
        <div className="flex items-center justify-between h-18 md:h-20 gap-4">
          <Link
            to="/"
            className="text-xl font-bold text-charcoal hover:text-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-industrial"
          >
            {siteName}
          </Link>

          <div className="flex items-center gap-6">
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={`
                    relative px-4 py-2 text-sm font-medium rounded-industrial
                    transition-colors duration-250
                    ${isActive(path) ? 'text-primary' : 'text-charcoal hover:text-accent'}
                  `}
                >
                  {isActive(path) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 border-2 border-accent rounded-industrial bg-accent/5 -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                    />
                  )}
                  <span className="relative">{label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          </div>

          <button
            type="button"
            className="md:hidden p-2.5 border-2 border-charcoal/20 rounded-industrial text-charcoal hover:border-accent hover:text-accent transition-colors duration-250"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden overflow-hidden border-t-2 border-charcoal/10"
            >
              <ul className="py-4 space-y-0.5">
                {navLinks.map(({ label, path }) => (
                  <li key={path}>
                    <Link
                      to={path}
                      onClick={() => setOpen(false)}
                      className={`
                        block py-3 px-4 text-sm font-medium rounded-industrial border-l-2 border-transparent -ml-px
                        transition-colors duration-250
                        ${isActive(path) ? 'border-accent bg-accent/10 text-primary' : 'text-charcoal hover:bg-charcoal/5 hover:border-charcoal/20'}
                      `}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}
