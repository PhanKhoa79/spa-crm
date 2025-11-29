"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/lib/cart-context"
import { CheckCircle, Edit, Loader2 } from "lucide-react"
import type { ShippingInfo, PaymentInfo } from "./checkout-content"
import { toast } from "sonner"

interface OrderReviewProps {
  shippingInfo: ShippingInfo
  paymentInfo: PaymentInfo
  onBackToShipping: () => void
  onBackToPayment: () => void
}

export function OrderReview({ shippingInfo, paymentInfo, onBackToShipping, onBackToPayment }: OrderReviewProps) {
  const router = useRouter()
  const { items, totalPrice, clearCart } = useCart()
  const [isProcessing, setIsProcessing] = useState(false)

  const shipping = totalPrice > 50 ? 0 : 5.99
  const tax = totalPrice * 0.1
  const total = totalPrice + shipping + tax

  const handlePlaceOrder = async () => {
    setIsProcessing(true)

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Clear cart and show success
    clearCart()
    toast.success("Order placed successfully!")

    // Redirect to success page
    setTimeout(() => {
      router.push("/checkout/success")
    }, 1000)
  }

  return (
    <div className="space-y-6">
      {/* Shipping Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-serif">Shipping Address</CardTitle>
              <CardDescription>Deliver to this address</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onBackToShipping}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-1">
            <p className="font-medium">
              {shippingInfo.firstName} {shippingInfo.lastName}
            </p>
            <p className="text-sm text-muted-foreground">{shippingInfo.address}</p>
            <p className="text-sm text-muted-foreground">
              {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
            </p>
            <p className="text-sm text-muted-foreground">{shippingInfo.country}</p>
            <p className="text-sm text-muted-foreground mt-2">{shippingInfo.email}</p>
            <p className="text-sm text-muted-foreground">{shippingInfo.phone}</p>
          </div>
        </CardContent>
      </Card>

      {/* Payment Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="font-serif">Payment Method</CardTitle>
              <CardDescription>Card ending in {paymentInfo.cardNumber.slice(-4)}</CardDescription>
            </div>
            <Button variant="ghost" size="sm" onClick={onBackToPayment}>
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded bg-secondary">
              <CheckCircle className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{paymentInfo.cardName}</p>
              <p className="text-sm text-muted-foreground">•••• •••• •••• {paymentInfo.cardNumber.slice(-4)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Order Items */}
      <Card>
        <CardHeader>
          <CardTitle className="font-serif">Order Items</CardTitle>
          <CardDescription>{items.length} items in your order</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-secondary flex-shrink-0">
                <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-medium">{item.name}</h4>
                <p className="text-sm text-muted-foreground">{item.category}</p>
                <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            </div>
          ))}

          <Separator />

          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Shipping</span>
              <span className="font-medium">{shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Tax</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <Separator />
            <div className="flex justify-between text-lg font-semibold">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Button size="lg" className="w-full" onClick={handlePlaceOrder} disabled={isProcessing}>
        {isProcessing ? (
          <>
            <Loader2 className="h-5 w-5 mr-2 animate-spin" />
            Processing Order...
          </>
        ) : (
          "Place Order"
        )}
      </Button>
    </div>
  )
}
