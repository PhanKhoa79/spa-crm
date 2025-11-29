import { Button } from "@/components/ui/button"
import Link from "next/link"

export function BookingCTA() {
  return (
    <section className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-balance">
            Ready to Begin Your <span className="font-semibold">Wellness Journey?</span>
          </h2>
          <p className="text-lg md:text-xl leading-relaxed opacity-90">
            Book your appointment today and discover the perfect blend of relaxation, rejuvenation, and personalized
            care that awaits you at Serenity.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" variant="secondary" className="text-base px-8" asChild>
              <Link href="/booking">Schedule Appointment</Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-base px-8 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              asChild
            >
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
