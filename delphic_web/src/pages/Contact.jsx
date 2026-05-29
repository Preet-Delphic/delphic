import { motion } from 'framer-motion'

export default function Contact() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen gap-6 px-4">
      <motion.h1
        className="text-5xl font-bold tracking-tight"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        Contact
      </motion.h1>
      <motion.form
        className="flex flex-col gap-4 w-full max-w-sm"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
      >
        <input
          type="text"
          placeholder="Your name"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <input
          type="email"
          placeholder="Your email"
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
        />
        <textarea
          placeholder="Your message"
          rows={4}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none"
        />
        <motion.button
          type="submit"
          className="bg-violet-600 text-white rounded-lg py-2 font-medium"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Send
        </motion.button>
      </motion.form>
    </main>
  )
}
