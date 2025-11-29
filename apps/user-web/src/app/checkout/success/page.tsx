import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CheckoutSuccess } from "@/components/checkout/checkout-success"
export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <CheckoutSuccess />
      </main>
      <Footer />
    </div>
  )
}
