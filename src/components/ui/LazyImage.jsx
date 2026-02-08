import { useState } from 'react'

/**
 * Image with loading="lazy" and optional placeholder.
 * Use for portfolio or any content images when added.
 */
export default function LazyImage({ src, alt = '', className = '', ...props }) {
  const [loaded, setLoaded] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-charcoal/5" aria-hidden />
      )}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        {...props}
      />
    </div>
  )
}
