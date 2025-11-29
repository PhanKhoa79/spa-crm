"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { CreditCard, Lock } from "lucide-react"
import type { PaymentInfo } from "./checkout-content"

interface PaymentFormProps {
  onSubmit: (data: PaymentInfo) => void
  onBack: () => void
  initialData: PaymentInfo | null
}

export function PaymentForm({ onSubmit, onBack, initialData }: PaymentFormProps) {
  const [formData, setFormData] = useState<PaymentInfo>(
    initialData || {
      cardNumber: "",
      cardName: "",
      expiryDate: "",
      cvv: "",
      saveCard: false,
    },
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(formData)
  }

  const handleChange = (field: keyof PaymentInfo, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }

    if (parts.length) {
      return parts.join(" ")
    } else {
      return value
    }
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.slice(0, 2) + "/" + v.slice(2, 4)
    }
    return v
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-2">
          <CreditCard className="h-5 w-5 text-primary" />
          <CardTitle className="font-serif">Payment Information</CardTitle>
        </div>
        <CardDescription className="flex items-center gap-2">
          <Lock className="h-4 w-4" />
          Your payment information is secure and encrypted
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Card Number *</Label>
            <Input
              id="cardNumber"
              value={formData.cardNumber}
              onChange={(e) => handleChange("cardNumber", formatCardNumber(e.target.value))}
              required
              placeholder="1234 5678 9012 3456"
              maxLength={19}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="cardName">Cardholder Name *</Label>
            <Input
              id="cardName"
              value={formData.cardName}
              onChange={(e) => handleChange("cardName", e.target.value)}
              required
              placeholder="John Doe"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="expiryDate">Expiry Date *</Label>
              <Input
                id="expiryDate"
                value={formData.expiryDate}
                onChange={(e) => handleChange("expiryDate", formatExpiryDate(e.target.value))}
                required
                placeholder="MM/YY"
                maxLength={5}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cvv">CVV *</Label>
              <Input
                id="cvv"
                type="password"
                value={formData.cvv}
                onChange={(e) => handleChange("cvv", e.target.value.replace(/\D/g, ""))}
                required
                placeholder="123"
                maxLength={4}
              />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="saveCard"
              checked={formData.saveCard}
              onCheckedChange={(checked) => handleChange("saveCard", checked as boolean)}
            />
            <Label htmlFor="saveCard" className="text-sm font-normal cursor-pointer">
              Save card for future purchases
            </Label>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="outline" size="lg" onClick={onBack} className="flex-1 bg-transparent">
              Back
            </Button>
            <Button type="submit" size="lg" className="flex-1">
              Review Order
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
