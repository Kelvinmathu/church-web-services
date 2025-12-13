// components/ProjectsPreview.tsx
import Image from 'next/image'

export function ProjectsPreview() {
  const projects = [
    {
      image: '/images/slide1.jpg',
      title: 'Residential Boundary Survey',
      location: 'Kiambu County',
    },
    {
      image: '/images/slide2.png',
      title: 'Topographical Survey',
      location: 'Murang’a',
    },
    {
      image: '/images/slide3.jpg',
      title: 'Construction Setting Out',
      location: 'Thika Road Project',
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-blue-900">
          Recent Projects
        </h2>
        <p className="text-center text-gray-600 mt-4 max-w-xl mx-auto">
          A glimpse of some of the projects we have successfully completed.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {projects.map((p, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <div className="relative h-40 w-full rounded-xl overflow-hidden mb-4">
                <Image
                  src={p.image}
                  alt={p.title}
                  fill
                  className="object-cover"
                />
              </div>
              <h3 className="text-lg font-semibold text-blue-800">
                {p.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                {p.location}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}