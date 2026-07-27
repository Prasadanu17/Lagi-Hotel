import { Helmet } from 'react-helmet-async'
import PageTransition from '../components/layout/PageTransition'
import SectionHeading from '../components/ui/SectionHeading'
import GalleryGrid from '../components/sections/GalleryGrid'

export default function Gallery() {
  return (
    <PageTransition>
      <Helmet>
        <title>Gallery — Lagi Hotel</title>
        <meta name="description" content="Browse photos of Lagi Hotel's suites, pools, dining venues, and grounds." />
      </Helmet>

      <section className="container-lux pb-16 pt-40 sm:pt-48">
        <SectionHeading
          align="center"
          eyebrow="Visual Journey"
          title="Gallery"
          subtitle="A glimpse into the light, texture, and detail that define a stay at Lagi Hotel."
        />
      </section>

      <section className="container-lux pb-24 sm:pb-32">
        <GalleryGrid />
      </section>
    </PageTransition>
  )
}
