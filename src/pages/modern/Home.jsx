import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { hero, services, aboutEvolution, howWeWork, cta } from '../../data/content'

export default function ModernHome() {
  return (
    <>
      {/* 1. Hero — full viewport, headline in frame */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0 bg-charcoal" />
        <div className="absolute inset-0 bg-[linear-gradient(120deg,_rgba(36,141,172,0.12)_0%,_transparent_50%)]" />
        <div className="relative w-full max-w-6xl mx-auto px-6 md:px-10 lg:px-20 py-24 text-left">
          <motion.p
            className="text-accent text-sm font-medium uppercase tracking-[0.3em] mb-5"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Professional solutions
          </motion.p>
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-white leading-[1.05] tracking-tight max-w-3xl"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {hero.headline}
          </motion.h1>
          <motion.p
            className="mt-6 md:mt-8 text-base md:text-lg text-white/70 max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {hero.subhead}
          </motion.p>
          <motion.div className="mt-10 flex flex-wrap gap-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}>
            <Link
              to="/contact"
              className="inline-block px-8 py-4 bg-primary text-white font-medium border-2 border-primary hover:bg-primary-dark transition-colors"
            >
              {hero.ctaPrimary}
            </Link>
            <Link
              to="/portfolio"
              className="inline-block px-8 py-4 border-2 border-white/50 text-white hover:border-white hover:bg-white/5 transition-colors"
            >
              {hero.ctaSecondary}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* 2. Statement — asymmetric: large quote left, accent block right */}
      <section className="relative bg-off-white py-24 md:py-32 -mt-16 z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-12 lg:gap-0">
          <motion.div
            className="lg:w-[55%] pr-0 lg:pr-16"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-3xl md:text-4xl lg:text-5xl font-display font-semibold text-charcoal leading-tight">
              We focus on structure, precision, and execution.
            </p>
          </motion.div>
          <motion.div
            className="lg:w-[45%] h-48 lg:h-64 bg-accent/15 border-l-4 border-accent flex items-center pl-8"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-charcoal/80 text-lg">This section will be customized as offerings are finalized.</p>
          </motion.div>
        </div>
      </section>

      {/* 3. Services — bento: one large, three small */}
      <section className="relative bg-charcoal py-24 md:py-32 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <motion.h2
            className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-tight mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            What we offer
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
            <motion.div
              className="md:col-span-2 md:row-span-2 p-8 md:p-10 border-2 border-white/20 bg-white/5 hover:border-accent transition-colors"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <span className="text-accent text-sm font-medium uppercase tracking-widest">01</span>
              <h3 className="mt-4 text-2xl font-display font-semibold text-white">{services[0].title}</h3>
              <p className="mt-4 text-white/70">{services[0].description}</p>
            </motion.div>
            {services.slice(1, 4).map((s, i) => (
              <motion.div
                key={s.id}
                className="p-6 md:p-8 border-2 border-white/20 bg-white/5 hover:border-accent transition-colors"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15 + i * 0.05 }}
              >
                <span className="text-accent text-sm font-medium uppercase tracking-widest">{String(i + 2).padStart(2, '0')}</span>
                <h3 className="mt-3 text-xl font-display font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-white/60 text-sm">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How we work — timeline left, content right (asymmetric) */}
      <section className="relative bg-off-white py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <motion.h2
              className="text-4xl md:text-5xl font-display font-bold text-charcoal uppercase tracking-tight"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              How we work
            </motion.h2>
          </div>
          <div className="lg:w-2/3 space-y-12">
            {howWeWork.map((item, i) => (
              <motion.div
                key={item.step}
                className="relative pl-12 border-l-2 border-charcoal/20 hover:border-accent transition-colors"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <span className="absolute left-0 -translate-x-[calc(0.5rem+2px)] top-0 w-8 h-8 rounded-full bg-charcoal text-white flex items-center justify-center text-sm font-bold">
                  {item.step}
                </span>
                <h3 className="text-xl font-display font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-charcoal/70">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. About — full-bleed dark with overlapping light card */}
      <section className="relative py-32 md:py-40">
        <div className="absolute inset-0 bg-charcoal" />
        <div className="absolute inset-0 bg-grid-pattern-dark bg-grid opacity-50" style={{ backgroundSize: '32px 32px' }} />
        <div className="relative max-w-7xl mx-auto px-6 md:px-10">
          <motion.div
            className="relative z-10 max-w-2xl -mt-8 p-10 md:p-14 bg-off-white border-2 border-white/20 shadow-2xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal uppercase tracking-tight">
              {aboutEvolution.title}
            </h2>
            <p className="mt-6 text-charcoal/80 leading-relaxed">{aboutEvolution.body}</p>
            <ul className="mt-8 space-y-3">
              {aboutEvolution.points.map((point, i) => (
                <li key={i} className="flex items-center gap-3 text-charcoal">
                  <span className="w-6 h-6 border-2 border-accent flex items-center justify-center text-accent text-sm">✓</span>
                  {point}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* 6. CTA — dark, floating button */}
      <section className="relative bg-charcoal py-32 md:py-40 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row md:items-center md:justify-between gap-10">
          <motion.div
            className="max-w-xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white uppercase tracking-tight">
              {cta.title}
            </h2>
            <p className="mt-6 text-white/75 text-lg">{cta.body}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Link
              to="/contact"
              className="inline-block px-10 py-5 bg-primary text-white font-semibold border-2 border-primary hover:bg-primary-dark transition-colors text-lg"
            >
              {cta.buttonLabel}
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
