import { useState } from 'react'
import { contactForm } from '../../data/content'

export default function ProContact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }))

  const inputClass = "w-full px-4 py-3.5 border-2 border-charcoal/15 bg-white focus:border-accent focus:outline-none transition-colors"
  const labelClass = "block text-sm font-semibold text-charcoal mb-2"

  return (
    <>
      <section className="relative bg-white border-b-2 border-charcoal/10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(26,26,26,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,26,26,0.02)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
          <div className="h-1 w-12 bg-accent mx-auto mb-6" />
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight">Contact</h1>
          <p className="mt-5 text-charcoal/80 text-base">Send us a message and we will respond as soon as possible.</p>
        </div>
      </section>
      <section className="bg-off-white py-20">
        <div className="max-w-xl mx-auto px-6">
          <div className="bg-white border-2 border-charcoal/10 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div>
                <label htmlFor="name" className={labelClass}>{contactForm.nameLabel}</label>
                <input id="name" name="name" value={form.name} onChange={handleChange} placeholder={contactForm.namePlaceholder} className={inputClass} />
              </div>
              <div>
                <label htmlFor="email" className={labelClass}>{contactForm.emailLabel}</label>
                <input id="email" name="email" type="email" value={form.email} onChange={handleChange} placeholder={contactForm.emailPlaceholder} className={inputClass} />
              </div>
              <div>
                <label htmlFor="subject" className={labelClass}>{contactForm.subjectLabel}</label>
                <input id="subject" name="subject" value={form.subject} onChange={handleChange} placeholder={contactForm.subjectPlaceholder} className={inputClass} />
              </div>
              <div>
                <label htmlFor="message" className={labelClass}>{contactForm.messageLabel}</label>
                <textarea id="message" name="message" value={form.message} onChange={handleChange} placeholder={contactForm.messagePlaceholder} rows={5} className={`${inputClass} resize-y min-h-[120px]`} />
              </div>
              <button type="submit" className="w-full sm:w-auto px-8 py-3.5 bg-primary text-white font-semibold border-2 border-primary hover:bg-primary-dark transition-colors shadow-[0_2px_0_0_rgba(0,0,0,0.1)]">
                {contactForm.submitLabel}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
