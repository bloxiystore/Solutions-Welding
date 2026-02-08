import { motion, AnimatePresence } from 'framer-motion'
import { useTheme } from '../contexts/ThemeContext'
import ModernLayout from '../layouts/ModernLayout'
import ProLayout from '../layouts/ProLayout'

export default function SiteSwitchLayout() {
  const { mode } = useTheme()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={mode}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="min-h-screen"
      >
        {mode === 'professional' ? <ProLayout /> : <ModernLayout />}
      </motion.div>
    </AnimatePresence>
  )
}
