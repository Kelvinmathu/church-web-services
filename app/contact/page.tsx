export const metadata = {
  title: 'Contact Us | Grace Community Church',
  description: 'Get in touch with Grace Community Church.',
}

export default function ContactPage() {
  return (
    <main className="py-28">
      <div className="container mx-auto px-6 max-w-4xl">

        <h1 className="text-4xl font-bold text-gray-900">
          Contact Us
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Reach out to us for inquiries, prayer requests, or partnership.
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <div>
            <p className="text-gray-700">
              📍 Kigumo, Kiambu County  
              <br />📞 +254 792 546 773 
              <br />✉️ mathusoftware34@gmail.com
            </p>
          </div>

          <div className="rounded-2xl bg-gray-100 h-64">
            {/* Map placeholder */}
          </div>
        </div>

      </div>
    </main>
  )
}
