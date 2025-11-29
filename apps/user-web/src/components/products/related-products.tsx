import { type Product, products } from "@/lib/products-data"
import { ProductCard } from "./product-card"

interface RelatedProductsProps {
  currentProduct: Product
}

export function RelatedProducts({ currentProduct }: RelatedProductsProps) {
  const relatedProducts = products
    .filter((p) => p.category === currentProduct.category && p.id !== currentProduct.id)
    .slice(0, 4)

  if (relatedProducts.length === 0) return null

  return (
    <section className="py-16 bg-secondary/20">
      <div className="container mx-auto px-4 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-foreground mb-8">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}
