import { motion } from 'framer-motion'
import { services, servicesPage } from '../../data/content'

export default function ModernServices() {
  return (
    <>
      <section className="pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-4xl">
          <motion.p
            className="text-accent text-sm font-medium uppercase tracking-[0.3em]"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Services
          </motion.p>
          <motion.h1
            className="mt-4 text-5xl md:text-7xl font-display font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            What we offer
          </motion.h1>
          <motion.p
            className="mt-8 text-white/70 text-lg max-w-2xl"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            {servicesPage.intro}
          </motion.p>
        </div>
      </section>

      <section className="pb-32 px-6 md:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={s.id}
                className="group p-8 md:p-10 border-2 border-white/20 bg-white/5 hover:border-accent hover:bg-white/10 transition-all"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="text-accent text-sm font-medium uppercase tracking-widest">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="mt-4 text-2xl font-display font-semibold text-white group-hover:text-accent transition-colors">{s.title}</h2>
                <p className="mt-4 text-white/60">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
