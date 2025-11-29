"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useState } from "react"

const testimonials = [
  {
    name: "Sarah Mitchell",
    role: "Wellness Enthusiast",
    content:
      "The most transformative spa experience I've ever had. The attention to detail and the serene atmosphere made me feel like I was in paradise.",
    rating: 5,
  },
  {
    name: "Emily Roberts",
    role: "Business Executive",
    content:
      "After a stressful week, Serenity Spa is my go-to sanctuary. The therapists are incredibly skilled and the treatments are heavenly.",
    rating: 5,
  },
  {
    name: "Jessica Chen",
    role: "Yoga Instructor",
    content:
      "I recommend Serenity to all my students. The holistic approach to wellness and the natural products they use align perfectly with my values.",
    rating: 5,
  },
]

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            What Our <span className="font-semibold">Guests Say</span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Hear from those who have experienced the transformative power of our treatments.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`border-none transition-all duration-300 ${
                  index === activeIndex ? "md:scale-105 shadow-xl" : "md:scale-100 shadow-md"
                }`}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-relaxed italic">"{testimonial.content}"</p>
                  <div className="pt-4">
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
