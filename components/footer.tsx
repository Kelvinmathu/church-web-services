// components/Footer.tsx
import Link from 'next/link'
import { Facebook, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-blue-900 text-gray-200">
      <div className="container mx-auto px-6 py-16 grid gap-10 md:grid-cols-3">
        {/* Brand */}
        <div>
          <h3 className="text-2xl font-bold text-white">SurveyConsult</h3>
          <p className="mt-4 text-gray-300 max-w-sm">
            Professional survey and consultancy services delivering accurate,
            reliable, and timely solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-lg font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2">
            <li><Link href="/" className="hover:text-white">Home</Link></li>
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/services" className="hover:text-white">Services</Link></li>
            <li><Link href="/projects" className="hover:text-white">Projects</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
          </ul>
        </div>

        {/* Contact & Social */}
        <div>
          <h4 className="text-lg font-semibold text-white">Contact</h4>
          <p className="mt-4">Phone: <a href="tel:+254792546773" className="hover:text-white">+254 792 546 773</a></p>
          <p>Email: <a href="mailto:info@surveyconsult.co.ke" className="hover:text-white">mathusoftware34@gmail.com</a></p>

          <div className="flex gap-4 mt-6">
            <a
              href="#"
              aria-label="Facebook"
              className="p-2 bg-blue-800 rounded-full hover:bg-blue-700 transition"
            >
              <Facebook size={20} />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="p-2 bg-blue-800 rounded-full hover:bg-blue-700 transition"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-blue-800 py-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} SurveyConsult. All rights reserved. Developed By Kelvin Waithira.
      </div>
    </footer>
  )
}

// Usage:
// import Footer from '@/components/Footer'
// Place <Footer /> at the bottom of your layout or pages