import { useState } from 'react'

/**
 * Image wrapper that fades in once loaded and always uses native lazy loading.
 */
export default function LazyImage({
  src,
  srcSet,
  sizes,
  alt,
  className = '',
  imgClassName = '',
  priority = false,
  ...props
}) {
  const [loaded, setLoaded] = useState(priority)
  const webpSrc =
    typeof src === 'string' && src.startsWith('/assets/') && /\.(jpe?g|png)$/i.test(src)
      ? src.replace(/\.(jpe?g|png)$/i, '.webp')
      : null

  return (
    <div className={`relative overflow-hidden bg-charcoal ${className}`}>
      <picture className="block h-full w-full">
        {(srcSet || webpSrc) && (
          <source type="image/webp" srcSet={srcSet || webpSrc} sizes={sizes} />
        )}
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : undefined}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-700 ease-out ${
            loaded ? 'scale-100 opacity-100 blur-0' : 'scale-105 opacity-0 blur-sm'
          } ${imgClassName}`}
          {...props}
        />
      </picture>
    </div>
  )
}
