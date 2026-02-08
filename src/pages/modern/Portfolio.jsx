import { motion } from 'framer-motion'
import { portfolioPlaceholders } from '../../data/content'

const sizes = ['large', 'normal', 'normal', 'normal', 'large', 'normal'] // asymmetric grid

export default function ModernPortfolio() {
  return (
    <>
      <section className="pt-32 pb-16 px-6 md:px-10">
        <motion.p
          className="text-accent text-sm font-medium uppercase tracking-[0.3em]"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Portfolio
        </motion.p>
        <motion.h1
          className="mt-4 text-5xl md:text-7xl font-display font-bold text-white leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          Our work
        </motion.h1>
        <motion.p
          className="mt-8 text-white/60 max-w-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          This area will be populated with project highlights as they are finalized.
        </motion.p>
      </section>

      <section className="pb-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-fr">
          {portfolioPlaceholders.map((item, i) => (
            <motion.div
              key={item.id}
              className={`border-2 border-white/20 bg-white/5 flex items-center justify-center hover:border-accent transition-colors ${
                sizes[i] === 'large' ? 'md:col-span-2 md:row-span-2 min-h-[280px]' : 'min-h-[200px]'
              }`}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              whileHover={{ scale: 1.02 }}
            >
              <span className="text-white/40 text-sm font-medium uppercase tracking-wider">{item.title}</span>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
