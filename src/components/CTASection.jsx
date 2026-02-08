import { motion } from 'framer-motion'
import { cta } from '../data/content'
import Button from './ui/Button'

export default function CTASection() {
  return (
    <section className="relative bg-charcoal text-white border-t-2 border-accent overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern-dark bg-grid opacity-100" aria-hidden />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-24 md:py-30">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4 }}
        >
          <div className="h-1 w-12 bg-accent rounded-full mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {cta.title}
          </h2>
          <p className="mt-5 text-white/85 text-lg md:text-xl leading-relaxed">
            {cta.body}
          </p>
          <div className="mt-10">
            <Button
              to="/contact"
              variant="dark"
              size="lg"
            >
              {cta.buttonLabel}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
