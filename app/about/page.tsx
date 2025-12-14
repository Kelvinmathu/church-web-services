import Image from 'next/image'

export const metadata = {
  title: 'About Us | Grace Community Church',
  description: 'Learn about our vision, mission, leadership, and faith foundation.',
}

export default function AboutPage() {
  return (
    <main className="py-28">
      <div className="container mx-auto px-6 max-w-4xl">

        <h1 className="text-4xl font-bold text-gray-900">
          About Our Church
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Grace Community Church is a Christ-centered ministry committed to
          teaching the Word of God, discipleship, and transforming lives.
        </p>

        {/* Vision & Mission */}
        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Our Vision</h2>
            <p className="mt-4 text-gray-600">
              To raise spiritually grounded believers who impact society through
              faith, integrity, and service.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-semibold text-gray-900">Our Mission</h2>
            <p className="mt-4 text-gray-600">
              To preach the Gospel, nurture believers, and establish strong,
              Christ-centered communities.
            </p>
          </div>
        </div>

        {/* Senior Pastor */}
        <div className="mt-20 flex flex-col md:flex-row gap-10 items-center">
          <div className="relative h-64 w-64 rounded-3xl overflow-hidden">
            <Image
              src="/images/senior-pastor.jpg"
              alt="Senior Pastor"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold text-gray-900">
              Senior Pastor
            </h3>
            <p className="mt-4 text-gray-600 max-w-xl">
              Our Senior Pastor provides spiritual leadership and oversight,
              guiding the church with wisdom, humility, and a strong biblical
              foundation.
            </p>
          </div>
        </div>

      </div>
    </main>
  )
}
