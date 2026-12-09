import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import Button from '../components/ui/Button'
import PageTransition from '../components/layout/PageTransition'

export default function NotFound() {
  return (
    <PageTransition>
      <Helmet>
        <title>Page Not Found — Hotel Golden Pagoda</title>
      </Helmet>
      <section className="flex min-h-[50vh] flex-col items-center justify-center gap-6 px-6 py-12 text-center">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-7xl text-champagne sm:text-8xl"
        >
          404
        </motion.span>
        <h1 className="text-3xl sm:text-4xl">This Path Doesn&rsquo;t Lead Anywhere</h1>
        <p className="max-w-sm text-ivory/60">
          The page you&rsquo;re looking for may have been moved or no longer exists.
        </p>
        <Button to="/">Return Home</Button>
      </section>
    </PageTransition>
  )
}
