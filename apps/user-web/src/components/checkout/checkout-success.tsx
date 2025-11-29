"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle, Home, Package } from "lucide-react"

export function CheckoutSuccess() {
  const orderNumber = Math.random().toString(36).substring(2, 10).toUpperCase()

  return (
    <section className="py-20 bg-background min-h-[80vh] flex items-center">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardContent className="pt-12 pb-8 text-center">
              <div className="mb-6 flex justify-center">
                <div className="p-4 rounded-full bg-primary/10">
                  <CheckCircle className="h-16 w-16 text-primary" />
                </div>
              </div>

              <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Order Confirmed!</h1>
              <p className="text-lg text-muted-foreground mb-8">
                Thank you for your purchase. Your order has been successfully placed.
              </p>

              <div className="p-6 rounded-lg bg-secondary/30 mb-8">
                <p className="text-sm text-muted-foreground mb-2">Order Number</p>
                <p className="text-2xl font-bold font-mono text-primary">{orderNumber}</p>
              </div>

              <div className="space-y-4 text-left mb-8">
                <div className="flex items-start gap-3">
                  <Package className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Order Confirmation</p>
                    <p className="text-sm text-muted-foreground">
                      We&apos;ve sent a confirmation email with your order details.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Package className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Estimated Delivery</p>
                    <p className="text-sm text-muted-foreground">Your order will arrive within 3-5 business days.</p>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/products">Continue Shopping</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/">
                    <Home className="h-5 w-5 mr-2" />
                    Back to Home
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
