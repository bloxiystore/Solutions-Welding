import { Link } from 'react-router-dom'
import { hero, services, howWeWork, aboutPage, cta } from '../../data/content'

export default function ProHome() {
  return (
    <>
      {/* 1. Hero — industrial strip with accent and presence */}
      <section className="relative bg-white border-b-2 border-charcoal/10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(26,26,26,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,26,26,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-6 py-20 md:py-28 text-center">
          <div className="h-1 w-16 bg-accent mx-auto mb-8" />
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-charcoal leading-tight tracking-tight">
            {hero.headline}
          </h1>
          <p className="mt-6 text-charcoal/80 text-lg max-w-2xl mx-auto leading-relaxed">
            {hero.subhead}
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-primary text-white font-semibold border-2 border-primary hover:bg-primary-dark hover:border-primary-dark transition-colors shadow-[0_2px_0_0_rgba(0,0,0,0.1)]"
            >
              {hero.ctaPrimary}
            </Link>
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center px-8 py-3.5 border-2 border-accent text-accent font-semibold hover:bg-accent/10 transition-colors"
            >
              {hero.ctaSecondary}
            </Link>
          </div>
          <p className="mt-10 text-sm text-charcoal/60 uppercase tracking-widest">
            Serving clients with reliability and clear communication
          </p>
        </div>
      </section>

      {/* 2. Intro — accent border block */}
      <section className="bg-off-white py-16 border-b border-charcoal/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-2xl border-l-4 border-accent bg-white py-8 pl-8 pr-8 shadow-[0_1px_3px_rgba(0,0,0,0.06)]">
            <p className="text-charcoal/85 text-base leading-relaxed">
              Our services are customized to meet the needs of each client. This section will be updated as our service offerings are finalized.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Services — cards with number, shadow, accent hover */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-baseline gap-4 mb-12">
            <div className="h-px flex-1 max-w-12 bg-accent" />
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal tracking-tight">What we offer</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s, i) => (
              <div
                key={s.id}
                className="group bg-off-white border-2 border-charcoal/10 p-6 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-accent hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all duration-200"
              >
                <span className="inline-block text-xs font-bold text-accent uppercase tracking-wider">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-semibold text-charcoal group-hover:text-primary transition-colors">{s.title}</h3>
                <p className="mt-2 text-charcoal/70 text-sm leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process — industrial step blocks */}
      <section className="bg-off-white py-20 border-t-2 border-charcoal/10">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-baseline gap-4 mb-12">
            <div className="h-px flex-1 max-w-12 bg-accent" />
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal tracking-tight">How we work</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howWeWork.map((item) => (
              <div key={item.step} className="relative">
                <div className="w-14 h-14 border-2 border-primary bg-primary text-white flex items-center justify-center text-xl font-bold shadow-[0_2px_0_0_rgba(0,0,0,0.1)]">
                  {item.step}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-charcoal">{item.title}</h3>
                <p className="mt-2 text-charcoal/70 text-sm leading-relaxed">{item.description}</p>
                {item.step < 4 && (
                  <div className="hidden lg:block absolute top-7 left-full w-full h-0.5 bg-charcoal/15 -translate-x-4" style={{ width: 'calc(100% + 1rem)' }} aria-hidden />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Values — cards with top accent bar */}
      <section className="bg-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-baseline gap-4 mb-4">
            <div className="h-px flex-1 max-w-12 bg-accent" />
            <h2 className="text-2xl md:text-3xl font-bold text-charcoal tracking-tight">{aboutPage.title}</h2>
          </div>
          <p className="text-center text-charcoal/80 text-sm max-w-2xl mx-auto mb-14">{aboutPage.intro}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutPage.values.map((v, i) => (
              <div key={i} className="bg-off-white border-2 border-charcoal/10 pt-1 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-accent transition-colors">
                <div className="h-1 w-full bg-accent" aria-hidden />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-charcoal">{v.title}</h3>
                  <p className="mt-3 text-charcoal/70 text-sm leading-relaxed">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA — charcoal strip, industrial */}
      <section className="relative bg-charcoal text-white py-20 border-t-2 border-accent">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{cta.title}</h2>
          <p className="mt-5 text-white/85 text-base max-w-xl mx-auto">{cta.body}</p>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center justify-center px-10 py-4 bg-primary text-white font-semibold border-2 border-primary hover:bg-primary-dark transition-colors shadow-[0_2px_0_0_rgba(0,0,0,0.2)]"
          >
            {cta.buttonLabel}
          </Link>
        </div>
      </section>
    </>
  )
}
