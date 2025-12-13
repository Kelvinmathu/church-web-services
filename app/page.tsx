import Navbar from "@/components/navbar";
import Hero from "@/components/Hero";
import { ServicesSection } from "@/components/ServicesSection";
import { WhyChooseUs } from "@/components/WhyChooseUs";
import { ProjectsPreview } from "@/components/ProjectsPreview"
import Footer from "@/components/footer";

export default function Home() {
  return (
    <main className="bg-white">
      <Navbar />
      <Hero />
      <ServicesSection/>
      <WhyChooseUs/>
      <ProjectsPreview/>
      <Footer />
    </main>
  );
}