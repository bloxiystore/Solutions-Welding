import { portfolioPlaceholders } from '../../data/content'

export default function ProPortfolio() {
  return (
    <>
      <section className="relative bg-white border-b-2 border-charcoal/10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(26,26,26,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(26,26,26,0.02)_1px,transparent_1px)] bg-[size:48px_48px]" aria-hidden />
        <div className="relative max-w-5xl mx-auto px-6 py-16 md:py-20 text-center">
          <div className="h-1 w-12 bg-accent mx-auto mb-6" />
          <h1 className="text-3xl md:text-4xl font-bold text-charcoal tracking-tight">Portfolio</h1>
          <p className="mt-5 text-charcoal/80 text-base max-w-xl mx-auto">
            This area will be populated with project highlights as they are finalized.
          </p>
        </div>
      </section>
      <section className="bg-off-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioPlaceholders.map((item) => (
              <div
                key={item.id}
                className="aspect-[4/3] bg-white border-2 border-charcoal/10 flex items-center justify-center shadow-[0_1px_3px_rgba(0,0,0,0.06)] hover:border-accent hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-all duration-200"
              >
                <span className="text-charcoal/50 text-sm font-medium">{item.title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
