import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function NotFound() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-4 px-4">
      <motion.h1
        className="text-8xl font-bold text-violet-600"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        404
      </motion.h1>
      <p className="text-xl text-gray-500">Page not found.</p>
      <Link to="/" className="text-violet-600 underline underline-offset-4">
        Go home
      </Link>
    </main>
  )
}
