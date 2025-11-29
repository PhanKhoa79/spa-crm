import { Sparkles, Leaf, Heart, Flower } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: Sparkles,
    title: "Massage Therapy",
    description: "Relieve tension and restore balance with our expert massage techniques.",
  },
  {
    icon: Leaf,
    title: "Facial Treatments",
    description: "Rejuvenate your skin with customized facial treatments using natural ingredients.",
  },
  {
    icon: Heart,
    title: "Body Treatments",
    description: "Indulge in luxurious body wraps, scrubs, and detoxifying therapies.",
  },
  {
    icon: Flower,
    title: "Wellness Packages",
    description: "Complete spa experiences designed for total mind and body renewal.",
  },
]

export function ServicesOverview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            Our <span className="font-semibold">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Discover our curated selection of treatments designed to nurture your body, calm your mind, and uplift your
            spirit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="border-none bg-card hover:shadow-lg transition-all duration-300 group">
                <CardContent className="p-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Icon className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
