// app/about/page.tsx
import type { Metadata } from 'next'
import Navbar from '@/components/navbar'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'About Us | Professional Survey Consultancy',
  description: 'Learn more about our survey consultancy firm, our mission, values, and commitment to accuracy and professionalism.',
}

export default function AboutPage() {
  return (
    <main className="pt-24 pb-5">
      <Navbar/>
      <div className="container mx-auto px-6 max-w-5xl">
        <h1 className="text-4xl font-bold text-blue-900">About Us</h1>

        <p className="mt-6 text-gray-700 leading-relaxed">
          We are a professional survey consultancy firm committed to delivering accurate,
          reliable, and timely surveying solutions. Our services support land owners,
          developers, engineers, architects, and institutions across Kenya.
        </p>

        <p className="mt-4 text-gray-700 leading-relaxed">
          With a strong foundation in modern surveying techniques and the use of advanced
          equipment, we ensure that every project is executed with precision and adherence
          to professional standards.
        </p>

        {/* Mission & Vision */}
        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <div className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-semibold text-blue-800">Our Mission</h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              To provide dependable survey and consultancy services that empower informed
              decision-making while upholding integrity, accuracy, and professionalism.
            </p>
          </div>

          <div className="bg-gray-50 p-8 rounded-2xl">
            <h2 className="text-2xl font-semibold text-blue-800">Our Vision</h2>
            <p className="mt-4 text-gray-700 leading-relaxed">
              To be a trusted survey consultancy firm recognized for excellence, innovation,
              and client satisfaction.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="mt-14">
          <h2 className="text-2xl font-semibold text-blue-800">Our Core Values</h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            <li className="bg-white p-5 rounded-xl shadow text-gray-700">Accuracy & Precision</li>
            <li className="bg-white p-5 rounded-xl shadow text-gray-700">Professional Integrity</li>
            <li className="bg-white p-5 rounded-xl shadow text-gray-700">Timely Delivery</li>
            <li className="bg-white p-5 rounded-xl shadow text-gray-700">Client Satisfaction</li>
          </ul>
        </div>

        {/* Compliance */}
        <div className="mt-14 bg-blue-50 p-8 rounded-2xl">
          <h2 className="text-2xl font-semibold text-blue-900">Professional Compliance</h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Our operations adhere to relevant professional and regulatory requirements.
            We apply industry best practices and maintain ethical standards in all our
            engagements.
          </p>
        </div>
      </div> <br />
      <Footer/>
    </main>
  )
}

