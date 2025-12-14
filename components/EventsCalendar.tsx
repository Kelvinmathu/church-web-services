'use client'

import { motion } from 'framer-motion'

const events = [
  {
    day: 'SUN',
    date: '08',
    title: 'Sunday Worship Service',
    time: '9:00 AM – 12:00 PM',
    location: 'Main Sanctuary',
  },
  {
    day: 'WED',
    date: '11',
    title: 'Midweek Fellowship',
    time: '6:00 PM – 7:30 PM',
    location: 'Church Hall',
  },
  {
    day: 'FRI',
    date: '13',
    title: 'Prayer & Intercession',
    time: '5:30 PM – 7:00 PM',
    location: 'Prayer Room',
  },
  {
    day: 'SAT',
    date: '14',
    title: 'Youth Fellowship',
    time: '2:00 PM – 4:30 PM',
    location: 'Youth Center',
  },
]

export default function EventsCalendar() {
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
            Events & Programs
          </span>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold text-gray-900">
            Upcoming Church Activities
          </h2>
          <p className="mt-6 text-gray-600 text-lg">
            Join us in our upcoming services, fellowships, and special programs
            designed to strengthen faith and community.
          </p>
        </motion.div>

        {/* Calendar List */}
        <div className="mt-20 max-w-4xl mx-auto space-y-6">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex items-center gap-6 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition"
            >
              {/* Date Block */}
              <div className="flex flex-col items-center justify-center rounded-xl bg-gray-900 text-white w-20 h-20">
                <span className="text-xs font-semibold tracking-widest">
                  {event.day}
                </span>
                <span className="text-2xl font-bold">
                  {event.date}
                </span>
              </div>

              {/* Event Info */}
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900">
                  {event.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {event.time} · {event.location}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
