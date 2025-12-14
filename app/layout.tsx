import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/navbar'
import FloatingContact from '@/components/FloatingContact'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: {
    default: 'Grace Community Church',
    template: '%s | Grace Community Church',
  },
  description:
    'Grace Community Church is a Christ-centered ministry committed to teaching the Word of God, discipleship, and transforming communities through faith.',
  keywords: [
    'Grace Community Church',
    'Church in Murang’a',
    'Christian church Kenya',
    'Sunday worship service',
    'Church ministries',
    'Bible teaching church',
  ],
  authors: [{ name: 'Grace Community Church Media Team' }],
  openGraph: {
    title: 'Grace Community Church',
    description:
      'A Christ-centered ministry committed to spiritual growth, discipleship, and community transformation.',
    type: 'website',
    locale: 'en_KE',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased bg-white text-gray-800">
        <Header/>

        {/* Main Content */}
        <main className="flex-grow pt-20">
          {children}
        </main>

        {/* Floating WhatsApp & Call */}
        <FloatingContact />

        {/* Enterprise Footer */}
        <Footer />
      </body>
    </html>
  )
}
