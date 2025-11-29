import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProductsHero } from "@/components/products/products-hero"
import { ProductsGrid } from "@/components/products/products-grid"

export default function ProductsPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <ProductsHero />
        <ProductsGrid />
      </main>
      <Footer />
    </div>
  )
}
