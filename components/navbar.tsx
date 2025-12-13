// components/Navbar.tsx
'use client'

import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
       {/* Logo + Name */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/file.svg"
            alt="SurveyConsult Logo"
            width={25}
            height={25}
            className="object-contain"
          />
          <span className="text-xl font-bold text-blue-900">SurveyConsult</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <Link href="/" className="hover:text-blue-700">Home</Link>
          <Link href="/about" className="hover:text-blue-700">About</Link>
          <Link href="/services" className="hover:text-blue-700">Services</Link>
          <Link href="/projects" className="hover:text-blue-700">Projects</Link>
          <Link href="/contact" className="hover:text-blue-700">Contact</Link>
        </nav>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href="tel:+254792546773"
            className="px-4 py-2 rounded-lg border border-blue-700 text-blue-700 font-semibold hover:bg-blue-50 transition"
          >
            Call
          </a>
          <a
            href="https://wa.me/254792546773"
            className="px-4 py-2 rounded-lg bg-green-600 text-white font-semibold hover:bg-green-700 transition"
          >
            WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-800"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <nav className="flex flex-col px-6 py-4 gap-4 text-gray-700 font-medium">
            <Link href="/" onClick={() => setOpen(false)}>Home</Link>
            <Link href="/about" onClick={() => setOpen(false)}>About</Link>
            <Link href="/services" onClick={() => setOpen(false)}>Services</Link>
            <Link href="/projects" onClick={() => setOpen(false)}>Projects</Link>
            <Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>

            <div className="flex gap-3 pt-4">
              <a
                href="tel:+254792546773"
                className="flex-1 text-center px-4 py-2 rounded-lg border border-blue-700 text-blue-700 font-semibold"
              >
                Call
              </a>
              <a
                href="https://wa.me/254792546773"
                className="flex-1 text-center px-4 py-2 rounded-lg bg-green-600 text-white font-semibold"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

// Usage:
// import Navbar from '@/components/Navbar'
// Place <Navbar /> inside app/layout.tsx above {children}