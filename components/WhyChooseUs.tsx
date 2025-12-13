// components/WhyChooseUs.tsx
import Image from 'next/image'

export function WhyChooseUs() {
  const reasons = [
    'Licensed and experienced professionals',
    'Modern surveying equipment',
    'Accurate and reliable results',
    'Timely project delivery',
  ]

  return (
    <section className="py-25 bg-white">
      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        {/* Text Section */}
        <div>
          <h2 className="text-3xl font-bold text-blue-900">
            Why Choose Us
          </h2>
          <p className="mt-4 text-gray-600">
            Our commitment to accuracy, professionalism, and client satisfaction sets us apart.
          </p>

          <ul className="mt-6 space-y-4">
            {reasons.map((r, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-1 h-3 w-3 rounded-full bg-green-600"></span>
                <span className="text-gray-700">{r}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Image Section */}
        <div className="relative w-full h-64 md:h-80 lg:h-[420px] rounded-2xl overflow-hidden shadow">
          <Image
            src="/images/why-choose-us.webp"
            alt="Professional survey and mapping services"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  )
}