import Header from '@/components/navbar'
import Hero from '@/components/Hero'
import Welcome from '@/components/Welcome'
import Ministries from '@/components/Ministries'
import SermonsPreview from '@/components/SermonsPreview'
import EventsCalendar from '@/components/EventsCalendar'
import Branches from '@/components/Branches'

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Welcome/>
      <Ministries/>
      <SermonsPreview/>
      <EventsCalendar/>
      <Branches/>
    </>
  )
}
