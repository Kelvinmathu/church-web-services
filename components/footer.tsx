import Link from 'next/link'
import { Facebook, Linkedin, Youtube, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-6 py-20">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Church Identity */}
          <div>
            <h3 className="text-xl font-semibold text-white">
              Grace Community Church
            </h3>
            <p className="mt-4 text-sm leading-relaxed">
              A Christ-centered ministry committed to spiritual growth,
              discipleship, and transforming communities through the Word of God.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 text-sm">
              <li><Link href="/" className="hover:text-white">Home</Link></li>
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/ministries" className="hover:text-white">Ministries</Link></li>
              <li><Link href="/sermons" className="hover:text-white">Sermons</Link></li>
              <li><Link href="/events" className="hover:text-white">Events</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white">
              Contact Us
            </h4>
            <ul className="mt-4 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-1" />
                <span>Kigumo, Kigumo County, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4" />
                <span>+254 792 546 773</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4" />
                <span>mathusoftware34@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Social & Vision */}
          <div>
            <h4 className="text-lg font-semibold text-white">
              Connect With Us
            </h4>
            <p className="mt-4 text-sm">
              Stay connected with our ministry and weekly updates.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a href="#" className="hover:text-white">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="hover:text-white">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Grace Community Church. All rights reserved.
          </p>
          <p className="mt-3 md:mt-0">
            Designed & Developed with excellence by Kelvin Mathu Waithira
          </p>
        </div>
      </div>
    </footer>
  )
}
