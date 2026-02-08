export default function Section({
  children,
  className = '',
  dark = false,
  containerClass = '',
  grid = false,
  ...props
}) {
  return (
    <section
      className={`
        relative py-24 md:py-32
        ${dark ? 'bg-charcoal text-white' : 'bg-off-white text-charcoal'}
        ${grid && !dark ? 'bg-grid-pattern bg-grid' : ''}
        ${grid && dark ? 'bg-grid-pattern-dark bg-grid' : ''}
        ${className}
      `}
      {...props}
    >
      <div className={`max-w-6xl mx-auto px-5 md:px-8 ${containerClass}`}>
        {children}
      </div>
    </section>
  )
}
