'use client'

import { Phone, MessageCircle } from 'lucide-react'

export default function FloatingContact() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
      {/* WhatsApp */}
      <a
        href="https://wa.me/254792546773"
        target="_blank"
        rel="noopener noreferrer"
        className="group flex items-center gap-3 bg-green-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-700 transition-all"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
        <span className="hidden group-hover:inline text-sm whitespace-nowrap">
          Chat on WhatsApp
        </span>
      </a>

      {/* Phone */}
      <a
        href="tel:+254792546773"
        className="group flex items-center gap-3 bg-blue-700 text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-800 transition-all"
        aria-label="Call us"
      >
        <Phone size={22} />
        <span className="hidden group-hover:inline text-sm whitespace-nowrap">
          Call Us
        </span>
      </a>
    </div>
  )
}