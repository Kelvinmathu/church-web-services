export const metadata = {
  title: 'Ministries | Grace Community Church',
  description: 'Explore our church ministries serving all age groups.',
}

const ministries = [
  { name: 'Men Ministry', description: 'Building godly leadership among men.' },
  { name: 'Women Ministry', description: 'Empowering women in faith and service.' },
  { name: 'Youth Ministry', description: 'Raising a generation grounded in Christ.' },
  { name: 'Children Ministry', description: 'Nurturing faith from an early age.' },
]

export default function MinistriesPage() {
  return (
    <main className="py-28 bg-gray-50">
      <div className="container mx-auto px-6">

        <h1 className="text-4xl font-bold text-gray-900 text-center">
          Our Ministries
        </h1>

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {ministries.map((ministry, index) => (
            <div
              key={index}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {ministry.name}
              </h3>
              <p className="mt-3 text-gray-600 text-sm">
                {ministry.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </main>
  )
}
