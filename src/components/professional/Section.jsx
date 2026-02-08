export default function Section({
  children,
  className = '',
  dark = false,
  containerClass = '',
  ...props
}) {
  return (
    <section
      className={`
        relative py-20 md:py-24
        ${dark ? 'bg-charcoal text-white' : 'bg-off-white text-charcoal'}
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
