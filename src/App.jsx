import { HelmetProvider } from 'react-helmet-async'
import { MotionConfig } from 'framer-motion'
import AppRouter from './routes'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <HelmetProvider>
        <AppRouter />
      </HelmetProvider>
    </MotionConfig>
  )
}
