import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { GalleryGrid } from "@/components/gallery/gallery-grid"

export const metadata = {
  title: "Gallery - Serenity Spa & Wellness",
  description:
    "Explore our beautiful spa facilities, treatment rooms, and relaxation spaces through our photo gallery.",
}

export default function GalleryPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <GalleryGrid />
      </main>
      <Footer />
    </div>
  )
}
