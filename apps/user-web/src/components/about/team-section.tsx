import { Card, CardContent } from "@/components/ui/card"

const teamMembers = [
  {
    name: "Emma Thompson",
    role: "Master Massage Therapist",
    image: "/professional-spa-therapist-woman.jpg",
    bio: "With over 15 years of experience, Emma specializes in deep tissue and Swedish massage.",
  },
  {
    name: "Sophia Martinez",
    role: "Lead Aesthetician",
    image: "/professional-aesthetician-woman.jpg",
    bio: "Sophia brings expertise in advanced skincare and holistic facial treatments.",
  },
  {
    name: "Isabella Chen",
    role: "Wellness Director",
    image: "/wellness-director-woman.jpg",
    bio: "Isabella oversees our holistic wellness programs and therapeutic services.",
  },
  {
    name: "Michael Anderson",
    role: "Spa Manager",
    image: "/placeholder.svg?height=400&width=400",
    bio: "Michael ensures every guest receives exceptional service and care.",
  },
]

export function TeamSection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            Meet Our <span className="font-semibold">Team</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Our skilled professionals are dedicated to your wellness journey, bringing expertise, compassion, and
            personalized care to every treatment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {teamMembers.map((member, index) => (
            <Card key={index} className="border-none overflow-hidden group">
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <CardContent className="p-6 space-y-2">
                <h3 className="text-xl font-serif font-semibold">{member.name}</h3>
                <p className="text-sm text-primary font-medium">{member.role}</p>
                <p className="text-sm text-muted-foreground leading-relaxed">{member.bio}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
