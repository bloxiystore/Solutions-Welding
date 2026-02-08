import { useState } from 'react'
import { useFloating, offset, shift, autoUpdate, useDismiss, useInteractions } from '@floating-ui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'

const labels = { modern: 'Modern View', professional: 'Professional View' }

const buttonClassByVariant = {
  default: 'border-charcoal/15 hover:border-accent text-charcoal hover:text-accent',
  minimal: 'border-white/40 hover:border-white text-white hover:text-white',
}

export default function ThemeToggle({ variant = 'default' }) {
  const { mode, setMode } = useTheme()
  const [open, setOpen] = useState(false)

  const { x, y, strategy, refs, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: 'bottom-end',
    middleware: [offset(8), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  })
  const dismiss = useDismiss(context, { outsidePress: true })
  const { getReferenceProps, getFloatingProps } = useInteractions([dismiss])

  return (
    <div className="relative">
      <button
        ref={refs.setReference}
        type="button"
        {...getReferenceProps({
          onClick: () => setOpen((o) => !o),
          className: `flex items-center gap-2 px-3 py-2 rounded-industrial border-2 transition-colors duration-250 text-sm font-medium ${buttonClassByVariant[variant] || buttonClassByVariant.default}`,
          'aria-expanded': open,
          'aria-haspopup': 'listbox',
          'aria-label': 'Switch view mode',
        })}
      >
        <span className="hidden sm:inline">{labels[mode]}</span>
        <svg className={`w-4 h-4 ${variant === 'minimal' ? 'text-white/80' : 'text-charcoal/60'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={refs.setFloating}
            style={{ position: strategy, top: y ?? 0, left: x ?? 0 }}
            {...getFloatingProps({
              className: 'z-[100] min-w-[180px] rounded-card border-2 border-charcoal/15 bg-white shadow-card-hover py-1',
              role: 'listbox',
            })}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15 }}
          >
            <button
              type="button"
              role="option"
              aria-selected={mode === 'modern'}
              onClick={() => { setMode('modern'); setOpen(false) }}
              className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${mode === 'modern' ? 'bg-primary/10 text-primary' : 'text-charcoal hover:bg-charcoal/5'}`}
            >
              {labels.modern}
            </button>
            <button
              type="button"
              role="option"
              aria-selected={mode === 'professional'}
              onClick={() => { setMode('professional'); setOpen(false) }}
              className={`w-full text-left px-4 py-2.5 text-sm font-medium transition-colors ${mode === 'professional' ? 'bg-primary/10 text-primary' : 'text-charcoal hover:bg-charcoal/5'}`}
            >
              {labels.professional}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
