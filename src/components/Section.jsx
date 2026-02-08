/**
 * Section container with optional grid background and dark variant.
 */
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
        relative py-20 md:py-28 lg:py-30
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
