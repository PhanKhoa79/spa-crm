import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckoutContent } from "@/components/checkout/checkout-content"
export default function CheckoutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <CheckoutContent />
      </main>
      <Footer />
    </div>
  )
}
