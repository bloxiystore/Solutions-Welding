import { aboutPage } from '../../data/content'

export default function ProAbout() {
  return (
    <>
      <section className="relative bg-white border-b-2 border-charcoal/10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(26,26,26,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,26,26,0.02)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
          <div className="h-1 w-12 bg-accent mx-auto mb-6" />
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight">{aboutPage.title}</h1>
          <p className="mt-5 text-charcoal/80 text-base max-w-2xl mx-auto leading-relaxed">{aboutPage.intro}</p>
        </div>
      </section>
      <section className="bg-off-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-baseline gap-4 mb-12">
            <div className="h-px flex-1 max-w-12 bg-accent" />
            <h2 className="text-xl font-bold text-charcoal tracking-tight">What we stand for</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {aboutPage.values.map((v, i) => (
              <div
                key={i}
                className="bg-white border-2 border-charcoal/10 pt-1 shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-accent transition-colors"
              >
                <div className="h-1 w-full bg-accent" aria-hidden />
                <div className="p-6">
                  <h2 className="text-lg font-semibold text-charcoal">{v.title}</h2>
                  <p className="mt-3 text-charcoal/70 text-sm leading-relaxed">{v.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
