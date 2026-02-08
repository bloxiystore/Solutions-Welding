import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { hero } from '../data/content'
import Button from './ui/Button'

export default function Hero() {
  return (
    <section className="relative bg-off-white border-b-2 border-charcoal/10 overflow-hidden">
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 bg-grid-pattern bg-grid opacity-100"
        aria-hidden
      />
      <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-charcoal/[0.02] to-transparent" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-32 lg:py-36">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="h-1 w-16 bg-accent rounded-full mb-8" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-charcoal tracking-tight leading-[1.1]">
              {hero.headline}
            </h1>
            <p className="mt-6 md:mt-8 text-lg md:text-xl text-charcoal/75 leading-relaxed max-w-xl">
              {hero.subhead}
            </p>
            <motion.div
              className="mt-10 md:mt-12 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Button to="/contact" variant="primary" size="lg">
                {hero.ctaPrimary}
              </Button>
              <Button to="/portfolio" variant="outline" size="lg">
                {hero.ctaSecondary}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
