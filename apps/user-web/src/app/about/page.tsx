import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { TeamSection } from "@/components/about/team-section"
import { ValuesSection } from "@/components/about/values-section"

export const metadata = {
  title: "About Us - Serenity Spa & Wellness",
  description:
    "Learn about our story, meet our team, and discover the values that make Serenity Spa a sanctuary for wellness and relaxation.",
}

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <AboutHero />
        <TeamSection />
        <ValuesSection />
      </main>
      <Footer />
    </div>
  )
}
