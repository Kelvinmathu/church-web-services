// app/projects/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'Projects | Survey Consultancy Portfolio',
  description: 'View completed land surveying, mapping, and construction setting out projects delivered with precision and professionalism.',
}

export default function ProjectsPage() {
  const projects = [
    {
      image: '/images/slide1.jpg',
      title: 'Residential Boundary Survey',
      location: 'Kiambu County',
      desc: 'Boundary re-establishment and documentation for private residential land.'
    },
    {
      image: '/images/slide2.png',
      title: 'Topographical Survey',
      location: 'Murang’a County',
      desc: 'Detailed topographical mapping for proposed development planning.'
    },
    {
      image: '/images/slide3.jpg',
      title: 'Construction Setting Out',
      location: 'Urban Infrastructure Project',
      desc: 'Accurate setting out of structures in accordance with approved engineering drawings.'
    },
    {
      image: '/images/slide1.jpg',
      title: 'Residential Boundary Survey',
      location: 'Kiambu County',
      desc: 'Boundary re-establishment and documentation for private residential land.'
    },
    {
      image: '/images/slide2.png',
      title: 'Topographical Survey',
      location: 'Murang’a County',
      desc: 'Detailed topographical mapping for proposed development planning.'
    },
    {
      image: '/images/slide3.jpg',
      title: 'Construction Setting Out',
      location: 'Urban Infrastructure Project',
      desc: 'Accurate setting out of structures in accordance with approved engineering drawings.'
    }
  ]

  return (
    <main className="pt-24 pb-5">
        <Navbar/>
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-blue-900">Our Projects</h1>
        <p className="mt-4 max-w-2xl text-gray-700">
          Below is a selection of projects we have successfully completed for individuals, developers, and organizations.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <div key={i} className="bg-white rounded-2xl shadow hover:shadow-lg transition p-6">
              <div className="relative h-40 w-full rounded-xl overflow-hidden mb-4">
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    className="object-cover"
                  />
                </div>
              <h3 className="text-lg font-semibold text-blue-800">{p.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{p.location}</p>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div> <br />
      <Footer/>
    </main>
  )
}
