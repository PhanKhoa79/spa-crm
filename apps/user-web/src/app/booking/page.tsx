import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BookingForm } from "@/components/booking/booking-form"

export const metadata = {
  title: "Book Appointment - Serenity Spa & Wellness",
  description: "Schedule your spa appointment online. Choose your service, therapist, and preferred date and time.",
}

export default function BookingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <BookingForm />
      </main>
      <Footer />
    </div>
  )
}
