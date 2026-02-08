/**
 * Consistent section title with industrial accent line.
 * light = for light backgrounds, dark = for charcoal sections
 */
export default function SectionHeading({
  title,
  subtitle,
  light = false,
  className = '',
}) {
  const textClass = light ? 'text-white' : 'text-charcoal'
  const subtitleClass = light ? 'text-white/80' : 'text-charcoal/80'

  return (
    <div className={className}>
      <div className="section-line mb-4" />
      <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight ${textClass}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-3 max-w-xl text-base md:text-lg leading-relaxed ${subtitleClass}`}>
          {subtitle}
        </p>
      )}
    </div>
  )
}
