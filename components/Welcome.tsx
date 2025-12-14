'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

export default function Welcome() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm uppercase tracking-widest text-yellow-600 font-semibold">
            Welcome Message
          </span>

          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            A Message from Our Senior Pastor
          </h2>

          <p className="mt-6 text-gray-700 text-lg leading-relaxed">
            We are a Christ-centered ministry committed to raising believers who are
            grounded in the Word, guided by faith, and equipped to impact their communities.
            Our mission is to nurture spiritual growth, uphold godly leadership, and extend
            the love of Christ to all.
          </p>

          <p className="mt-6 text-gray-700 text-lg leading-relaxed">
            Whether you are visiting for the first time or have been part of our church
            family for years, we welcome you to worship, grow, and serve with us as we
            pursue God’s purpose together.
          </p>

          <div className="mt-8">
            <p className="font-semibold text-gray-900">
              Rev. Kelvin Mathu Waithira
            </p>
            <p className="text-sm text-gray-600">
              Senior Pastor
            </p>
          </div>
        </motion.div>

        {/* Pastor Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative h-[420px] rounded-3xl overflow-hidden shadow-lg"
        >
          <Image
            src="/images/senior-pastor.jpg"
            alt="Senior Pastor"
            fill
            className="object-cover"
          />
        </motion.div>

      </div>
    </section>
  )
}
