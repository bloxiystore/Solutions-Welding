import { motion } from 'framer-motion'
import { aboutPage } from '../../data/content'

export default function ModernAbout() {
  return (
    <>
      <section className="pt-32 pb-24 px-6 md:px-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <motion.div
            className="lg:w-2/5"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-accent text-sm font-medium uppercase tracking-[0.3em]">About</p>
            <h1 className="mt-4 text-5xl md:text-6xl font-display font-bold text-white leading-tight uppercase tracking-tight">
              {aboutPage.title}
            </h1>
          </motion.div>
          <motion.div
            className="lg:w-3/5"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <p className="text-white/80 text-lg leading-relaxed">{aboutPage.intro}</p>
          </motion.div>
        </div>
      </section>

      <section className="pb-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {aboutPage.values.map((v, i) => (
            <motion.div
              key={i}
              className="p-8 border-2 border-white/20 bg-white/5 hover:border-accent transition-colors"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-accent text-4xl font-display font-bold">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-4 text-xl font-display font-semibold text-white">{v.title}</h2>
              <p className="mt-3 text-white/60 text-sm">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  )
}
