export const metadata = {
  title: 'Events | Grace Community Church',
  description: 'Upcoming church events and programs.',
}

export default function EventsPage() {
  return (
    <main className="py-28 bg-gray-50">
      <div className="container mx-auto px-6 max-w-3xl text-center">

        <h1 className="text-4xl font-bold text-gray-900">
          Church Events
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Stay updated with our upcoming services, fellowships, and special
          programs.
        </p>

        <div className="mt-16 rounded-2xl bg-white p-12 shadow-sm text-gray-500">
          Events will be listed here.
        </div>

      </div>
    </main>
  )
}
