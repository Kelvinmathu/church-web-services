import type { Metadata } from 'next'
import './globals.css'
import FloatingContact from '@/components/FloatingContact'

export const metadata: Metadata = {
  title: {
    default: 'Professional Survey & Consultancy Services',
    template: '%s | Survey & Consultancy Services',
  },
  description:
    'Professional land survey and consultancy services in Kiambu and surrounding areas. Boundary surveys, topographical surveys, and construction setting out.',
  keywords: [
    'land surveyor Kiambu',
    'survey consultancy Kenya',
    'boundary survey',
    'topographical survey',
    'construction setting out',
  ],
  authors: [{ name: 'Kelvin Mathu Waithira' }],
  openGraph: {
    title: 'Professional Survey & Consultancy Services',
    description:
      'Accurate, reliable and professional survey consultancy services in Kiambu County.',
    type: 'website',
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
            {/* Main content */}
        <main className="flex-grow pt-20">
          {children}
        </main>
        {/* Floating WhatsApp & Phone */}
        <FloatingContact />
      </body>
    </html>
  )
}