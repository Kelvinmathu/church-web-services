'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const ministries = [
  {
    title: 'Youth Ministry',
    image: '/images/ministries/youth.jpg',
  },
  {
    title: 'Women Fellowship',
    image: '/images/ministries/women.jpg',
  },
  {
    title: 'Men Fellowship',
    image: '/images/ministries/men.jpg',
  },
  {
    title: 'Children Ministry',
    image: '/images/ministries/children.jpg',
  },
  {
    title: 'Praise & Worship',
    image: '/images/ministries/worship.jpg',
  },
  {
    title: 'Outreach & Missions',
    image: '/images/ministries/outreach.jpg',
  },
]

export default function Ministries() {
  return (
    <section className="py-28 bg-gray-50">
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
            Our Ministries
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
            Serving Every Generation
          </h2>
          <p className="mt-6 text-gray-600 text-lg">
            Our ministries are designed to nurture spiritual growth, fellowship,
            and service across all ages and communities.
          </p>
        </motion.div>

        {/* Ministries Grid */}
        <div className="mt-20 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((ministry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-[320px] rounded-3xl overflow-hidden shadow-md"
            >
              <Image
                src={ministry.image}
                alt={ministry.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />

              {/* Text */}
              <div className="absolute bottom-6 left-6 right-6">
                <h3 className="text-xl font-semibold text-white">
                  {ministry.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
