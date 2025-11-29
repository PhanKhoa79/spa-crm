import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Clock, DollarSign } from "lucide-react"
import Link from "next/link"

const treatments = [
  {
    image: "/hot-stone-massage-therapy-spa.jpg",
    title: "Hot Stone Massage",
    description: "Warm volcanic stones melt away tension and promote deep relaxation.",
    duration: "90 min",
    price: "$180",
  },
  {
    image: "/luxury-facial-spa.png",
    title: "Radiance Facial",
    description: "Illuminate your complexion with our signature brightening facial.",
    duration: "60 min",
    price: "$150",
  },
  {
    image: "/aromatherapy-spa-treatment.jpg",
    title: "Aromatherapy Escape",
    description: "Surrender to bliss with essential oils and therapeutic touch.",
    duration: "120 min",
    price: "$220",
  },
]

export function FeaturedTreatments() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            Featured <span className="font-semibold">Treatments</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Experience our most beloved treatments, carefully crafted to deliver exceptional results and unforgettable
            relaxation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <Card key={index} className="overflow-hidden border-none group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={treatment.image || "/placeholder.svg"}
                  alt={treatment.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-2xl font-serif font-semibold">{treatment.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{treatment.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{treatment.duration}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-lg font-semibold text-primary">
                    <DollarSign className="h-5 w-5" />
                    <span>{treatment.price.replace("$", "")}</span>
                  </div>
                </div>
                <Button className="w-full bg-transparent" variant="outline" asChild>
                  <Link href="/booking">Book Now</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" asChild>
            <Link href="/services">View All Treatments</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
