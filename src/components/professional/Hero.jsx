import { hero } from '../../data/content'
import Button from '../ui/Button'

export default function Hero() {
  return (
    <section className="relative bg-off-white border-b-2 border-charcoal/10">
      <div className="max-w-6xl mx-auto px-5 md:px-8 py-20 md:py-28">
        <div className="max-w-2xl">
          <div className="h-px w-16 bg-accent mb-6" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-charcoal tracking-tight leading-tight">
            {hero.headline}
          </h1>
          <p className="mt-6 text-lg text-charcoal/80 leading-relaxed max-w-xl">
            {hero.subhead}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button to="/contact" variant="primary" size="lg">
              {hero.ctaPrimary}
            </Button>
            <Button to="/portfolio" variant="outline" size="lg">
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
