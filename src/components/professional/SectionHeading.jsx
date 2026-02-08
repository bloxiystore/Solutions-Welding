export default function SectionHeading({ title, subtitle, light = false, className = '' }) {
  const textClass = light ? 'text-white' : 'text-charcoal'
  const subtitleClass = light ? 'text-white/80' : 'text-charcoal/80'
  return (
    <div className={className}>
      <h2 className={`text-2xl md:text-3xl font-bold tracking-tight ${textClass}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-2 max-w-xl text-base leading-relaxed ${subtitleClass}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
