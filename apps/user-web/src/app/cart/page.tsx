import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { CartContent } from "@/components/cart/cart-content"

export default function CartPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <CartContent />
      </main>
      <Footer />
    </div>
  )
}
