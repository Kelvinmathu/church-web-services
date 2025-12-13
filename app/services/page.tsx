// app/services/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Survey Services | Professional Survey Consultancy',
  description: 'Land surveying, topographical surveys, GIS mapping and construction setting out services delivered with accuracy and professionalism.',
}

export default function ServicesPage() {
  const services = [
    {
      title: 'Land Surveying',
      desc: 'Accurate land measurements for boundary definition, title processing, subdivisions, and land registration.'
    },
    {
      title: 'Topographical Surveys',
      desc: 'Detailed mapping of natural and man-made features to support planning, engineering design, and development projects.'
    },
    {
      title: 'Boundary Surveys',
      desc: 'Identification and re-establishment of property boundaries using official survey records and field verification.'
    },
    {
      title: 'GIS & Mapping',
      desc: 'Spatial data collection, analysis, and visualization using modern GIS tools for informed decision-making.'
    },
    {
      title: 'Construction Setting Out',
      desc: 'Precise alignment and positioning of buildings, roads, and infrastructure according to approved designs.'
    }
  ]

  return (
    <main className="pt-24 pb-5 bg-gray-50">
        <Navbar/>
      <div className="container mx-auto px-6">
        <h1 className="text-4xl font-bold text-blue-900">Our Services</h1>
        <p className="mt-4 max-w-2xl text-gray-700">
          We offer a comprehensive range of professional survey and consultancy services tailored to meet project requirements across Kenya.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-8 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-800">{s.title}</h3>
              <p className="mt-4 text-gray-600 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div> <br />
      <Footer/>
    </main>
  )
}
       

