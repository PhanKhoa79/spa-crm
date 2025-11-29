import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/home/hero-section"
import { ServicesOverview } from "@/components/home/services-overview"
import { FeaturedTreatments } from "@/components/home/featured-treatments"
import { FeaturedProducts } from "@/components/home/featured-products"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { BookingCTA } from "@/components/home/booking-cta"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <ServicesOverview />
        <FeaturedTreatments />
        <FeaturedProducts />
        <TestimonialsSection />
        <BookingCTA />
      </main>
      <Footer />
    </div>
  )
}
