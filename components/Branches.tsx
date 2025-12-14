'use client'

import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

const branches = [
  {
    name: 'Headquarters Church',
    location: 'Kigumo, Murang’a County',
    phone: '+254 7XX XXX XXX',
  },
  {
    name: 'Thika Branch',
    location: 'Thika Town',
    phone: '+254 7XX XXX XXX',
  },
  {
    name: 'Murang’a Branch',
    location: 'Murang’a Town',
    phone: '+254 7XX XXX XXX',
  },
  {
    name: 'Kangema Branch',
    location: 'Kangema',
    phone: '+254 7XX XXX XXX',
  },
]

export default function Branches() {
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
            Our Churches
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
            Our Branch Churches
          </h2>
          <p className="mt-6 text-gray-600 text-lg">
            Our ministry is spread across different regions, united in vision,
            leadership, and purpose.
          </p>
        </motion.div>

        {/* Map + List */}
        <div className="mt-20 grid gap-12 lg:grid-cols-2 items-start">

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative h-[420px] rounded-3xl overflow-hidden shadow-md"
          >
            <iframe
              src="https://www.google.com/maps?q=Murang’a%20County&output=embed"
              className="h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Branch List */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {branches.map((branch, index) => (
              <div
                key={index}
                className="flex items-start gap-4 rounded-2xl border border-gray-200 p-6 hover:shadow-sm transition"
              >
                <MapPin className="mt-1 h-5 w-5 text-yellow-600" />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {branch.name}
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    {branch.location}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {branch.phone}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>

        </div>

      </div>
    </section>
  )
}
