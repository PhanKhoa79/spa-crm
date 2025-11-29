import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services/services-hero"
import { ServicesGrid } from "@/components/services/services-grid"

export const metadata = {
  title: "Services - Serenity Spa & Wellness",
  description:
    "Explore our comprehensive range of spa and wellness treatments including massage therapy, facials, body treatments, and wellness packages.",
}

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <ServicesHero />
        <ServicesGrid />
      </main>
      <Footer />
    </div>
  )
}
