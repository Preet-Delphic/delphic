import { motion } from 'framer-motion'

export default function About() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 px-4">
      <motion.h1
        className="text-5xl font-bold tracking-tight"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        About
      </motion.h1>
      <motion.p
        className="text-lg text-gray-500 max-w-md text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        This project uses React Router for navigation, Framer Motion for UI animations, and GSAP for timeline-based effects.
      </motion.p>
    </main>
  )
}
