'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { PlayCircle, Headphones } from 'lucide-react'

const sermons = [
  {
    title: 'Walking in Faith',
    preacher: 'Rev. John Doe',
    date: 'August 2025',
    thumbnail: '/images/sermons/sermon-1.jpg',
    type: 'video',
  },
  {
    title: 'Power of Prayer',
    preacher: 'Rev. John Doe',
    date: 'July 2025',
    thumbnail: '/images/sermons/sermon-2.jpg',
    type: 'audio',
  },
  {
    title: 'Living with Purpose',
    preacher: 'Rev. John Doe',
    date: 'July 2025',
    thumbnail: '/images/sermons/sermon-3.jpg',
    type: 'video',
  },
]

export default function SermonsPreview() {
  return (
    <section className="py-28 bg-white">
      <div className="container mx-auto px-6">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm uppercase tracking-widest text-yellow-600 font-semibold">
            Sermons & Media
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
            Teaching the Word with Clarity & Power
          </h2>
          <p className="mt-6 text-gray-600 text-lg">
            Access recent sermons and messages designed to strengthen faith,
            inspire purpose, and encourage spiritual growth.
          </p>
        </motion.div>

        {/* Sermons Grid */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {sermons.map((sermon, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group rounded-3xl overflow-hidden shadow-md bg-gray-50"
            >
              {/* Thumbnail */}
              <div className="relative h-56">
                <Image
                  src={sermon.thumbnail}
                  alt={sermon.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  {sermon.type === 'video' ? (
                    <PlayCircle className="h-14 w-14 text-white" />
                  ) : (
                    <Headphones className="h-14 w-14 text-white" />
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900">
                  {sermon.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {sermon.preacher} · {sermon.date}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 text-center"
        >
          <Link
            href="/sermons"
            className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-10 py-4 text-sm font-semibold text-white hover:bg-gray-800 transition"
          >
            View All Sermons
          </Link>
        </motion.div>

      </div>
    </section>
  )
}
