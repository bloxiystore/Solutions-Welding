import { motion } from 'framer-motion'
import { cta } from '../../data/content'
import Button from '../ui/Button'

export default function CTASection() {
  return (
    <section className="relative bg-charcoal text-white border-t-2 border-accent overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern-dark bg-grid opacity-100" aria-hidden />
      <div className="absolute top-0 right-0 w-[480px] h-[480px] bg-accent/15 rounded-full -translate-y-1/2 translate-x-1/3" aria-hidden />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full translate-y-1/2 -translate-x-1/2" aria-hidden />

      <div className="relative max-w-6xl mx-auto px-5 md:px-8 py-28 md:py-36">
        <motion.div
          className="max-w-xl"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
        >
          <div className="h-1 w-14 bg-accent rounded-full mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight">
            {cta.title}
          </h2>
          <p className="mt-6 text-white/85 text-lg md:text-xl leading-relaxed">
            {cta.body}
          </p>
          <motion.div className="mt-12" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button to="/contact" variant="dark" size="lg">
              {cta.buttonLabel}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
