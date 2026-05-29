import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'

export default function Home() {
  const headingRef = useRef(null)

  useEffect(() => {
    gsap.from(headingRef.current, { opacity: 0, y: -40, duration: 0.8, ease: 'power3.out' })
  }, [])

  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 px-4">
      <h1 ref={headingRef} className="text-5xl font-bold tracking-tight">
        Welcome Home
      </h1>
      <motion.p
        className="text-lg text-gray-500 max-w-md text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        A React app with Tailwind CSS, Framer Motion, and GSAP animations.
      </motion.p>
      <motion.a
        href="/about"
        className="px-6 py-3 bg-violet-600 text-white rounded-lg font-medium"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Learn more
      </motion.a>
    </main>
  )
}
