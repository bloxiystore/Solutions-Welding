import { motion } from 'framer-motion'

export default function ServiceCard({ title, description, href, index = 0 }) {
  const content = (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-24px' }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -4 }}
      className="h-full p-6 md:p-8 border-2 border-charcoal/12 rounded-card bg-white shadow-card transition-all duration-300 hover:border-accent hover:shadow-industrial"
    >
      <span className="inline-flex w-10 h-10 border-2 border-charcoal/15 rounded-industrial items-center justify-center text-charcoal/60 text-sm font-bold">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="mt-5 text-lg font-semibold text-charcoal">{title}</h3>
      <p className="mt-3 text-charcoal/75 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
  if (href) {
    return (
      <a href={href} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-card">
        {content}
      </a>
    )
  }
  return content
}
