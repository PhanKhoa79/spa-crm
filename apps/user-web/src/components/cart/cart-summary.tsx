"use client"

import Link from "next/link"
import { ShoppingBag } from "lucide-react"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"

export function CartSummary() {
  const { totalItems, totalPrice } = useCart()

  const shipping = totalPrice > 50 ? 0 : 5.99
  const tax = totalPrice * 0.1
  const total = totalPrice + shipping + tax

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <CardTitle className="font-serif">Order Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
          <span className="font-medium">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Shipping</span>
          <span className="font-medium">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Tax (10%)</span>
          <span className="font-medium">${tax.toFixed(2)}</span>
        </div>
        <Separator />
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span className="text-primary">${total.toFixed(2)}</span>
        </div>
        {totalPrice < 50 && (
          <p className="text-xs text-muted-foreground">Add ${(50 - totalPrice).toFixed(2)} more for free shipping!</p>
        )}
      </CardContent>
      <CardFooter className="flex flex-col gap-3">
        <Button className="w-full" size="lg" asChild>
          <Link href="/checkout">
            <ShoppingBag className="h-5 w-5 mr-2" />
            Proceed to Checkout
          </Link>
        </Button>
        <Button variant="outline" className="w-full bg-transparent" asChild>
          <Link href="/products">Continue Shopping</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}
