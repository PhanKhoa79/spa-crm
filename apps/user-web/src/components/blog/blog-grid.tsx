import { Card, CardContent } from "@/components/ui/card"
import { Calendar, User } from "lucide-react"
import Link from "next/link"

const blogPosts = [
  {
    id: 1,
    title: "5 Benefits of Regular Massage Therapy",
    excerpt: "Discover how consistent massage treatments can transform your health and wellbeing.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Emma Thompson",
    date: "March 15, 2024",
    category: "Massage",
  },
  {
    id: 2,
    title: "The Ultimate Guide to Skincare in Your 30s",
    excerpt: "Learn the essential skincare routine and treatments for maintaining youthful, radiant skin.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Sophia Martinez",
    date: "March 12, 2024",
    category: "Skincare",
  },
  {
    id: 3,
    title: "Creating a Home Spa Experience",
    excerpt: "Transform your bathroom into a relaxing spa retreat with these simple tips.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Isabella Chen",
    date: "March 8, 2024",
    category: "Wellness",
  },
  {
    id: 4,
    title: "The Power of Aromatherapy",
    excerpt: "Explore how essential oils can enhance relaxation and promote healing.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Emma Thompson",
    date: "March 5, 2024",
    category: "Wellness",
  },
  {
    id: 5,
    title: "What to Expect: Your First Facial",
    excerpt: "A complete guide to preparing for and enjoying your first professional facial treatment.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Sophia Martinez",
    date: "March 1, 2024",
    category: "Skincare",
  },
  {
    id: 6,
    title: "Stress Relief Through Spa Treatments",
    excerpt: "Learn which spa treatments are most effective for managing stress and anxiety.",
    image: "/placeholder.svg?height=400&width=600",
    author: "Isabella Chen",
    date: "February 28, 2024",
    category: "Wellness",
  },
]

export function BlogGrid() {
  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
            Wellness <span className="font-semibold">Blog</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Expert advice, wellness tips, and insights to support your journey to better health.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.id}`}>
              <Card className="border-none overflow-hidden group cursor-pointer h-full">
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {post.category}
                  </div>
                </div>
                <CardContent className="p-6 space-y-3">
                  <h3 className="text-xl font-serif font-semibold line-clamp-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-2 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{post.date}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
