export const metadata = {
  title: 'Sermons | Grace Community Church',
  description: 'Watch and listen to our latest sermons.',
}

export default function SermonsPage() {
  return (
    <main className="py-28">
      <div className="container mx-auto px-6 max-w-3xl text-center">

        <h1 className="text-4xl font-bold text-gray-900">
          Sermons & Teachings
        </h1>

        <p className="mt-6 text-lg text-gray-600">
          Access our sermon library featuring recent messages designed to build
          faith and spiritual maturity.
        </p>

        <div className="mt-16 rounded-2xl border border-dashed border-gray-300 p-12 text-gray-500">
          Sermon content will appear here.
        </div>

      </div>
    </main>
  )
}
