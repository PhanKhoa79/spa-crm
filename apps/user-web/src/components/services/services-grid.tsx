"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Clock, DollarSign, Search } from "lucide-react"
import Link from "next/link"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

const services = [
  {
    id: 1,
    category: "Massage",
    name: "Swedish Massage",
    description: "Classic relaxation massage with long, flowing strokes to ease tension.",
    duration: "60 min",
    price: 120,
    image: "/swedish-massage-spa.jpg",
  },
  {
    id: 2,
    category: "Massage",
    name: "Deep Tissue Massage",
    description: "Therapeutic massage targeting deep muscle layers for chronic tension relief.",
    duration: "90 min",
    price: 160,
    image: "/deep-tissue-massage.jpg",
  },
  {
    id: 3,
    category: "Massage",
    name: "Hot Stone Massage",
    description: "Heated volcanic stones melt away stress and promote deep relaxation.",
    duration: "90 min",
    price: 180,
    image: "/hot-stone-massage.png",
  },
  {
    id: 4,
    category: "Facial",
    name: "Hydrating Facial",
    description: "Deeply moisturizing treatment for dry, dehydrated skin.",
    duration: "60 min",
    price: 140,
    image: "/hydrating-facial-treatment.jpg",
  },
  {
    id: 5,
    category: "Facial",
    name: "Anti-Aging Facial",
    description: "Combat fine lines and wrinkles with peptides and antioxidants.",
    duration: "75 min",
    price: 180,
    image: "/anti-aging-facial.jpg",
  },
  {
    id: 6,
    category: "Facial",
    name: "Radiance Facial",
    description: "Brighten and illuminate your complexion with vitamin C treatments.",
    duration: "60 min",
    price: 150,
    image: "/radiance-facial-spa.jpg",
  },
  {
    id: 7,
    category: "Body",
    name: "Body Scrub",
    description: "Exfoliate and polish your skin with natural ingredients.",
    duration: "45 min",
    price: 110,
    image: "/body-scrub-spa-treatment.jpg",
  },
  {
    id: 8,
    category: "Body",
    name: "Body Wrap",
    description: "Detoxifying treatment that hydrates and firms your skin.",
    duration: "75 min",
    price: 150,
    image: "/body-wrap-spa.jpg",
  },
  {
    id: 9,
    category: "Wellness",
    name: "Day of Serenity",
    description: "Full day spa package including massage, facial, and lunch.",
    duration: "6 hours",
    price: 450,
    image: "/spa-day-relaxation.jpg",
  },
]

export function ServicesGrid() {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  const filteredServices = services.filter((service) => {
    const matchesSearch =
      service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = categoryFilter === "all" || service.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  return (
    <section className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Filters */}
        <div className="max-w-4xl mx-auto mb-12 space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search treatments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="Massage">Massage</SelectItem>
                <SelectItem value="Facial">Facial</SelectItem>
                <SelectItem value="Body">Body Treatments</SelectItem>
                <SelectItem value="Wellness">Wellness Packages</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <Card key={service.id} className="overflow-hidden border-none group">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                  {service.category}
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <h3 className="text-xl font-serif font-semibold">{service.name}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{service.description}</p>
                <div className="flex items-center justify-between pt-2">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>{service.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-lg font-semibold text-primary">
                    <DollarSign className="h-5 w-5" />
                    <span>{service.price}</span>
                  </div>
                </div>
                <Button className="w-full" asChild>
                  <Link href={`/services/${service.id}`}>View Details</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredServices.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No services found matching your criteria.</p>
          </div>
        )}
      </div>
    </section>
  )
}
