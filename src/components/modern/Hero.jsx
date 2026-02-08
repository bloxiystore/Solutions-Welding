import { motion } from 'framer-motion'
import { hero } from '../../data/content'
import Button from '../ui/Button'

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] flex items-center border-b-2 border-charcoal/10 overflow-hidden">
      {/* Layered backgrounds: dark gradient + grid + soft gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-charcoal/98 to-charcoal/95" aria-hidden />
      <div className="absolute inset-0 bg-grid-pattern-dark bg-grid opacity-60" aria-hidden />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-accent/5" aria-hidden />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-off-white to-transparent" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-32 w-full">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-1 w-20 bg-accent rounded-full mb-8" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.08] drop-shadow-sm">
              {hero.headline}
            </h1>
            <p className="mt-6 md:mt-8 text-lg md:text-xl text-white/80 leading-relaxed max-w-xl">
              {hero.subhead}
            </p>
            <motion.div
              className="mt-12 md:mt-14 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button to="/contact" variant="primary" size="lg">
                {hero.ctaPrimary}
              </Button>
              <Button to="/portfolio" variant="outlineLight" size="lg">
                {hero.ctaSecondary}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
