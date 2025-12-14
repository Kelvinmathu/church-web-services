'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/hero-worship.jpg"
        alt="Church worship service"
        fill
        priority
        className="object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white text-4xl md:text-6xl font-bold leading-tight"
          >
            Raising a People of Purpose, <br className="hidden md:block" />
            Faith, and Impact
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl"
          >
            A Christ-centered ministry committed to spiritual growth, strong leadership,
            and transforming lives through the Word of God.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="/sermons"
              className="rounded-full bg-yellow-500 px-8 py-4 text-sm font-semibold text-black hover:bg-yellow-400 transition"
            >
              Watch Latest Sermon
            </a>

            <a
              href="/contact"
              className="rounded-full border border-white px-8 py-4 text-sm font-semibold text-white hover:bg-white hover:text-black transition"
            >
              Visit Us This Sunday
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
