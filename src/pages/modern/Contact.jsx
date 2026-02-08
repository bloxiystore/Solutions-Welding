import { useState } from 'react'
import { motion } from 'framer-motion'
import { contactForm } from '../../data/content'

export default function ModernContact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  return (
    <>
      <section className="pt-32 pb-20 px-6 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <p className="text-accent text-sm font-medium uppercase tracking-[0.3em]">Contact</p>
            <h1 className="mt-4 text-5xl md:text-6xl font-display font-bold text-white leading-tight uppercase">
              Get in touch
            </h1>
            <p className="mt-8 text-white/60">
              Send us a message and we will respond as soon as possible.
            </p>
          </motion.div>
          <motion.form
            className="lg:col-span-7 space-y-6"
            onSubmit={(e) => e.preventDefault()}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <div>
              <label htmlFor="name" className="block text-sm text-white/70 uppercase tracking-wider mb-2">{contactForm.nameLabel}</label>
              <input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder={contactForm.namePlaceholder}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/20 text-white placeholder:text-white/40 focus:border-accent focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm text-white/70 uppercase tracking-wider mb-2">{contactForm.emailLabel}</label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder={contactForm.emailPlaceholder}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/20 text-white placeholder:text-white/40 focus:border-accent focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm text-white/70 uppercase tracking-wider mb-2">{contactForm.subjectLabel}</label>
              <input
                id="subject"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder={contactForm.subjectPlaceholder}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/20 text-white placeholder:text-white/40 focus:border-accent focus:outline-none transition-colors"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm text-white/70 uppercase tracking-wider mb-2">{contactForm.messageLabel}</label>
              <textarea
                id="message"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={contactForm.messagePlaceholder}
                rows={5}
                className="w-full px-4 py-4 bg-white/5 border-2 border-white/20 text-white placeholder:text-white/40 focus:border-accent focus:outline-none transition-colors resize-y"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-4 bg-primary text-white font-medium border-2 border-primary hover:bg-primary-dark transition-colors"
            >
              {contactForm.submitLabel}
            </button>
          </motion.form>
        </div>
      </section>
    </>
  )
}
