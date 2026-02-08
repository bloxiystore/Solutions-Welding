export default function ServiceCard({ title, description, href, index = 0 }) {
  const content = (
    <div className="h-full p-6 border-2 border-charcoal/10 rounded-industrial bg-white transition-colors duration-200 hover:border-accent">
      <span className="text-xs font-semibold text-primary uppercase tracking-wider">
        {String(index + 1).padStart(2, '0')}
      </span>
      <h3 className="mt-3 text-lg font-semibold text-charcoal">{title}</h3>
      <p className="mt-2 text-charcoal/75 text-sm leading-relaxed">{description}</p>
    </div>
  )
  if (href) {
    return (
      <a href={href} className="block h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded-industrial">
        {content}
      </a>
    )
  }
  return content
}
