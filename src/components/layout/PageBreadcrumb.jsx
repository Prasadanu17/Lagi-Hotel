import { Link } from 'react-router-dom'
import LazyImage from '../ui/LazyImage'
import { DEFAULT_BREADCRUMB_IMAGE } from '../../config/pageBreadcrumbs'
import { siteConfig } from '../../config/siteConfig'

function BreadcrumbTrail({ crumbs, compact = false }) {
  return (
    <nav aria-label="Breadcrumb" className={compact ? 'mt-3' : 'mt-5'}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-sm text-ivory/55">
        {crumbs.map((item, index) => {
          const isLast = index === crumbs.length - 1
          return (
            <li key={`${item.label}-${index}`} className="flex items-center gap-2">
              {index > 0 && (
                <span className="text-champagne/45 select-none" aria-hidden>
                  /
                </span>
              )}
              {item.to && !isLast ? (
                <Link
                  to={item.to}
                  className="transition-colors hover:text-champagne-light underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              ) : (
                <span className={isLast ? 'font-medium text-champagne-light' : undefined}>{item.label}</span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

function BreadcrumbContent({
  eyebrow,
  title,
  subtitle,
  crumbs,
  showTitle,
  signature,
  compact = false,
}) {
  return (
    <div className={compact ? 'max-w-xl' : 'max-w-lg lg:max-w-xl'}>
      {eyebrow && (
        <p
          className={`font-script text-champagne leading-none ${
            compact ? 'text-3xl sm:text-4xl' : 'text-4xl sm:text-5xl'
          }`}
        >
          {eyebrow}
        </p>
      )}

      {showTitle && title && (
        <h1
          className={`font-display text-ivory leading-tight ${
            compact ? 'mt-2 text-3xl sm:text-4xl' : 'mt-3 text-4xl sm:text-5xl lg:text-[3.25rem]'
          }`}
        >
          {title}
        </h1>
      )}

      {crumbs.length > 0 && <BreadcrumbTrail crumbs={crumbs} compact={compact} />}

      {subtitle && showTitle && (
        <p
          className={`font-serif font-light leading-relaxed text-ivory/72 ${
            compact ? 'mt-3 text-base' : 'mt-5 text-base sm:text-lg'
          }`}
        >
          {subtitle}
        </p>
      )}

      {signature && (
        <p
          className={`font-script text-champagne/90 ${
            compact ? 'mt-4 text-2xl' : 'mt-8 text-3xl sm:text-4xl'
          }`}
        >
          {signature}
        </p>
      )}
    </div>
  )
}

function BreadcrumbImage({ image, title }) {
  const responsiveWebpSet =
    image === '/assets/hotel/facade/IMG_6854.jpg'
      ? '/assets/hotel/facade/IMG_6854-480w.webp 480w, /assets/hotel/facade/IMG_6854-768w.webp 768w'
      : image === '/assets/hotel/facade/IMG_6873.jpg'
        ? '/assets/hotel/facade/IMG_6873-480w.webp 480w, /assets/hotel/facade/IMG_6873-768w.webp 768w'
        : image === '/assets/hotel/king-large/IMG_4827.jpg'
          ? '/assets/hotel/king-large/IMG_4827-480w.webp 480w, /assets/hotel/king-large/IMG_4827-768w.webp 768w'
          : undefined

  return (
    <div className="relative mx-auto flex w-full max-w-sm items-center justify-center lg:max-w-none lg:justify-end">
      <div
        className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-[radial-gradient(circle_at_center,rgba(128,0,32,0.18)_0%,rgba(229,213,195,0.22)_45%,transparent_70%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-4 top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-champagne/10 blur-3xl sm:h-72 sm:w-72"
        aria-hidden
      />
      <div className="relative aspect-square w-56 overflow-hidden rounded-full border border-champagne/35 shadow-[0_0_0_1px_rgba(201,162,77,0.15),0_24px_60px_rgba(0,0,0,0.55)] sm:w-64 lg:w-72">
        <LazyImage
          src={image}
          srcSet={responsiveWebpSet}
          sizes={responsiveWebpSet ? '(min-width: 1024px) 288px, (min-width: 640px) 256px, 224px' : undefined}
          alt={title ? `${title}` : 'Page visual'}
          priority
          className="h-full w-full"
          imgClassName="object-cover"
        />
        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-champagne/20" />
      </div>
    </div>
  )
}

export default function PageBreadcrumb({
  eyebrow,
  title,
  subtitle,
  image = DEFAULT_BREADCRUMB_IMAGE,
  crumbs = [],
  overlay = false,
  showTitle = true,
  signature = `The ${siteConfig.name} Team`,
}) {
  if (overlay) {
    return (
      <div className="container-lux relative z-10 w-full pt-28 pb-4 sm:pt-32">
        <BreadcrumbContent
          eyebrow={eyebrow}
          title={title}
          subtitle={subtitle}
          crumbs={crumbs}
          showTitle={showTitle}
          signature={showTitle ? signature : undefined}
          compact
        />
      </div>
    )
  }

  return (
    <section className="relative overflow-hidden border-b border-champagne/15 bg-obsidian pt-28 sm:pt-32">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_0%,rgba(201,162,77,0.12),transparent_55%)]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,162,77,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,77,0.4) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden
      />

      <div className="container-lux relative py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <BreadcrumbContent
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            crumbs={crumbs}
            showTitle={showTitle}
            signature={signature}
          />
          <BreadcrumbImage image={image} title={title} />
        </div>
      </div>
    </section>
  )
}
