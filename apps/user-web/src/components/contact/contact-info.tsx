import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const contactDetails = [
  {
    icon: MapPin,
    title: "Visit Us",
    details: ["123 Wellness Avenue", "Tranquil City, TC 12345"],
  },
  {
    icon: Phone,
    title: "Call Us",
    details: ["(555) 123-4567", "Mon-Sat: 9am - 7pm"],
  },
  {
    icon: Mail,
    title: "Email Us",
    details: ["info@serenityspa.com", "booking@serenityspa.com"],
  },
  {
    icon: Clock,
    title: "Hours",
    details: ["Mon-Fri: 9am - 8pm", "Sat-Sun: 10am - 6pm"],
  },
]

export function ContactInfo() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-serif font-semibold mb-8">Contact Information</h2>
      {contactDetails.map((item, index) => {
        const Icon = item.icon
        return (
          <Card key={index} className="border-none">
            <CardContent className="p-6 flex items-start space-x-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                {item.details.map((detail, idx) => (
                  <p key={idx} className="text-muted-foreground">
                    {detail}
                  </p>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
