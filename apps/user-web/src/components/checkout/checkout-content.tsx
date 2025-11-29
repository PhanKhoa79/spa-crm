"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CheckoutSteps } from "@/components/checkout/checkout-steps"
import { ShippingForm } from "./shipping-form"
import { PaymentForm } from "./payment-form"
import { OrderReview } from "@/components/checkout/order-review"
import { useCart } from "@/lib/cart-context"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export interface ShippingInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  country: string
}

export interface PaymentInfo {
  cardNumber: string
  cardName: string
  expiryDate: string
  cvv: string
  saveCard: boolean
}

export function CheckoutContent() {
  const router = useRouter()
  const { items } = useCart()
  const [currentStep, setCurrentStep] = useState(1)
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo | null>(null)
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo | null>(null)

  // Redirect if cart is empty
  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  const handleShippingSubmit = (data: ShippingInfo) => {
    setShippingInfo(data)
    setCurrentStep(2)
  }

  const handlePaymentSubmit = (data: PaymentInfo) => {
    setPaymentInfo(data)
    setCurrentStep(3)
  }

  const handleBackToShipping = () => {
    setCurrentStep(1)
  }

  const handleBackToPayment = () => {
    setCurrentStep(2)
  }

  return (
    <section className="py-12 bg-background min-h-[80vh]">
      <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/cart">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Cart
            </Link>
          </Button>
          <h1 className="text-4xl font-serif font-bold text-foreground mb-4">Checkout</h1>
          <CheckoutSteps currentStep={currentStep} />
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {currentStep === 1 && <ShippingForm onSubmit={handleShippingSubmit} initialData={shippingInfo} />}
            {currentStep === 2 && shippingInfo && (
              <PaymentForm onSubmit={handlePaymentSubmit} onBack={handleBackToShipping} initialData={paymentInfo} />
            )}
            {currentStep === 3 && shippingInfo && paymentInfo && (
              <OrderReview
                shippingInfo={shippingInfo}
                paymentInfo={paymentInfo}
                onBackToShipping={handleBackToShipping}
                onBackToPayment={handleBackToPayment}
              />
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24">{/* Order summary component will be added here */}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
