import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { BlogGrid } from "@/components/blog/blog-grid"

export const metadata = {
  title: "Wellness Blog - Serenity Spa & Wellness",
  description: "Discover wellness tips, spa insights, and self-care advice from our expert team.",
}

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <BlogGrid />
      </main>
      <Footer />
    </div>
  )
}
