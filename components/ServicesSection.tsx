// components/ServicesSection.tsx
export function ServicesSection() {
  const services = [
    { title: 'Land Surveying', desc: 'Accurate land measurements for boundary definition and land registration.' },
    { title: 'Topographical Surveys', desc: 'Detailed mapping of land features for planning and development.' },
    { title: 'Boundary Surveys', desc: 'Clear identification and confirmation of property boundaries.' },
    { title: 'GIS & Mapping', desc: 'Spatial data analysis and mapping using modern GIS tools.' },
    { title: 'Construction Setting Out', desc: 'Precise positioning and alignment for construction projects.' },
  ]

  return (
    <section className="py-1 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900">Our Services</h2>
        <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
          We provide professional survey solutions using modern equipment and experienced personnel.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold text-blue-800">{s.title}</h3>
              <p className="mt-3 text-gray-600">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
