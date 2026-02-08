import { cta } from '../../data/content'
import Button from '../ui/Button'

export default function CTASection() {
  return (
    <section className="bg-charcoal text-white border-t-2 border-accent">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-24">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            {cta.title}
          </h2>
          <p className="mt-4 text-white/85 text-lg leading-relaxed">
            {cta.body}
          </p>
          <div className="mt-8">
            <Button to="/contact" variant="dark" size="lg">
              {cta.buttonLabel}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
