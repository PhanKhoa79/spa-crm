import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact/contact-form"
import { ContactInfo } from "@/components/contact/contact-info"

export const metadata = {
  title: "Contact Us - Serenity Spa & Wellness",
  description:
    "Get in touch with Serenity Spa. Visit us, call, or send us a message. We're here to help you begin your wellness journey.",
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <section className="py-24 lg:py-32">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
                Get in <span className="font-semibold">Touch</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Have questions or ready to book? We're here to help you begin your wellness journey.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <ContactInfo />
              <ContactForm />
            </div>

            {/* Map */}
            <div className="mt-16 rounded-2xl overflow-hidden h-96 bg-muted">
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <p>Map placeholder - Google Maps integration would go here</p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
