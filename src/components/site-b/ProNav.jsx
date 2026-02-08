import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { siteName, navLinks } from '../../data/content'
import ThemeToggle from '../ThemeToggle'

export default function ProNav() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white border-b-2 border-charcoal/10 shadow-[0_1px_0_0_rgba(0,0,0,0.05)]">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-18">
        <Link to="/" className="text-xl font-bold text-charcoal hover:text-primary transition-colors tracking-tight">
          {siteName}
        </Link>
        <nav className="hidden sm:block">
          <ul className="flex items-center gap-8">
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <Link
                  to={path}
                  className={`text-sm font-semibold ${
                    isActive(path) ? 'text-primary' : 'text-charcoal/80 hover:text-primary'
                  } transition-colors`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="sm:hidden p-2 border border-charcoal/20 rounded text-charcoal"
            aria-label="Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="sm:hidden border-t border-charcoal/10 bg-white py-4 px-6">
          <ul className="space-y-2">
            {navLinks.map(({ label, path }) => (
              <li key={path}>
                <Link to={path} onClick={() => setOpen(false)} className={`block py-2 text-sm font-medium ${isActive(path) ? 'text-primary' : 'text-charcoal'}`}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
