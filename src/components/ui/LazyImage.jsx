import { useState } from 'react'

/**
 * Image wrapper that fades in once loaded and always uses native lazy loading.
 */
export default function LazyImage({ src, alt, className = '', imgClassName = '', ...props }) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-charcoal ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ease-out ${
          loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-sm'
        } ${imgClassName}`}
        {...props}
      />
    </div>
  )
}
