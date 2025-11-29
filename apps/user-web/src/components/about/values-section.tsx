import { Award, Heart, Leaf, Users } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    description: "We treat every guest with warmth, respect, and genuine care for their wellbeing.",
  },
  {
    icon: Leaf,
    title: "Natural Approach",
    description: "We use organic, eco-friendly products that honor both body and environment.",
  },
  {
    icon: Users,
    title: "Personalized Service",
    description: "Every treatment is tailored to your unique needs and preferences.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We maintain the highest standards in service, cleanliness, and professionalism.",
  },
]

export function ValuesSection() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            Our <span className="font-semibold">Values</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            These core principles guide everything we do at Serenity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card key={index} className="border-none bg-card text-center">
                <CardContent className="p-8 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-serif font-semibold">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
