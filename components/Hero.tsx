// components/HeroSlider.tsx
'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const slides = [
  {
    id: 1,
    image: '/images/slide1.jpg',
    title: 'Professional Survey & Mapping Services',
    subtitle: 'Accurate, reliable, and timely survey solutions you can trust.'
  },
  {
    id: 2,
    image: '/images/slide2.png',
    title: 'Modern Equipment & Experienced Professionals',
    subtitle: 'Delivering precision using the latest surveying technology.'
  },
  {
    id: 3,
    image: '/images/slide3.jpg',
    title: 'Trusted by Construction & Consultancy Firms',
    subtitle: 'Supporting projects with dependable survey data.'
  }
]

export default function HeroSlider() {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative h-[90vh] w-full overflow-hidden">
      <AnimatePresence>
        <motion.div
          key={slides[index].id}
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ duration: 1, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ 
              backgroundImage: `url(${slides[index].image})`,

             }}
          >
            <div className="h-full w-full bg-black/60 flex items-center">
              <div className="container mx-auto px-6">
                <h1 className="text-white text-4xl md:text-6xl font-bold max-w-3xl">
                  {slides[index].title}
                </h1>
                <p className="text-gray-200 mt-6 text-lg max-w-2xl">
                  {slides[index].subtitle}
                </p>

                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="tel:+254792546773"
                    className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold transition"
                  >
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/254792546773"
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
                  >
                    WhatsApp Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  )
}
