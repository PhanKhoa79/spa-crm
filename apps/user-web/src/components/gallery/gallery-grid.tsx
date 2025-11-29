"use client"

import { useState } from "react"
import { X } from "lucide-react"
import { Dialog, DialogContent } from "@/components/ui/dialog"

const images = [
  { id: 1, src: "/placeholder.svg?height=600&width=800", alt: "Massage treatment room" },
  { id: 2, src: "/placeholder.svg?height=600&width=800", alt: "Relaxation lounge" },
  { id: 3, src: "/placeholder.svg?height=600&width=800", alt: "Facial treatment" },
  { id: 4, src: "/placeholder.svg?height=600&width=800", alt: "Sauna room" },
  { id: 5, src: "/placeholder.svg?height=600&width=800", alt: "Hydrotherapy pool" },
  { id: 6, src: "/placeholder.svg?height=600&width=800", alt: "Reception area" },
  { id: 7, src: "/placeholder.svg?height=600&width=800", alt: "Couples massage room" },
  { id: 8, src: "/placeholder.svg?height=600&width=800", alt: "Meditation room" },
  { id: 9, src: "/placeholder.svg?height=600&width=800", alt: "Product display" },
]

export function GalleryGrid() {
  const [selectedImage, setSelectedImage] = useState<(typeof images)[0] | null>(null)

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            Our <span className="font-semibold">Gallery</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Step inside our tranquil sanctuary and discover the spaces where relaxation and rejuvenation come to life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative h-80 rounded-lg overflow-hidden cursor-pointer group"
              onClick={() => setSelectedImage(image)}
            >
              <img
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
            </div>
          ))}
        </div>

        {/* Lightbox */}
        <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
          <DialogContent className="max-w-4xl p-0 border-none">
            {selectedImage && (
              <div className="relative">
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-4 right-4 z-10 p-2 bg-background/80 rounded-full hover:bg-background transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
                <img
                  src={selectedImage.src || "/placeholder.svg"}
                  alt={selectedImage.alt}
                  className="w-full h-auto rounded-lg"
                />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  )
}
