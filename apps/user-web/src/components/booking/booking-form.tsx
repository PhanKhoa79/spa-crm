"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import { Check } from "lucide-react"

const services = [
  { id: "1", name: "Swedish Massage", duration: "60 min", price: "$120" },
  { id: "2", name: "Deep Tissue Massage", duration: "90 min", price: "$160" },
  { id: "3", name: "Hot Stone Massage", duration: "90 min", price: "$180" },
  { id: "4", name: "Hydrating Facial", duration: "60 min", price: "$140" },
  { id: "5", name: "Anti-Aging Facial", duration: "75 min", price: "$180" },
]

const therapists = [
  { id: "1", name: "Emma Thompson", specialty: "Massage Therapy" },
  { id: "2", name: "Sophia Martinez", specialty: "Facial Specialist" },
  { id: "3", name: "Isabella Chen", specialty: "Holistic Wellness" },
]

const timeSlots = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM"]

export function BookingForm() {
  const [step, setStep] = useState(1)
  const [date, setDate] = useState<Date | undefined>(new Date())
  const [formData, setFormData] = useState({
    service: "",
    therapist: "",
    time: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  })

  const handleNext = () => {
    if (step < 4) setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Booking submitted:", { ...formData, date })
  }

  return (
    <section className="py-24 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 space-y-4">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light">
              Book Your <span className="font-semibold">Appointment</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Follow the simple steps to schedule your perfect spa experience.
            </p>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center mb-12">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                    step >= s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step > s ? <Check className="h-5 w-5" /> : s}
                </div>
                {s < 4 && (
                  <div className={`w-16 md:w-24 h-1 transition-colors ${step > s ? "bg-primary" : "bg-muted"}`} />
                )}
              </div>
            ))}
          </div>

          {/* Form Steps */}
          <Card className="border-none shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl font-serif">
                {step === 1 && "Choose Service"}
                {step === 2 && "Select Therapist"}
                {step === 3 && "Pick Date & Time"}
                {step === 4 && "Your Information"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Choose Service */}
              {step === 1 && (
                <div className="space-y-4">
                  {services.map((service) => (
                    <div
                      key={service.id}
                      onClick={() => setFormData({ ...formData, service: service.id })}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.service === service.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <h3 className="font-semibold">{service.name}</h3>
                          <p className="text-sm text-muted-foreground">{service.duration}</p>
                        </div>
                        <span className="text-lg font-semibold text-primary">{service.price}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 2: Select Therapist */}
              {step === 2 && (
                <div className="space-y-4">
                  {therapists.map((therapist) => (
                    <div
                      key={therapist.id}
                      onClick={() => setFormData({ ...formData, therapist: therapist.id })}
                      className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                        formData.therapist === therapist.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <h3 className="font-semibold">{therapist.name}</h3>
                      <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Step 3: Pick Date & Time */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <Label className="mb-4 block">Select Date</Label>
                    <div className="flex justify-center">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        className="rounded-lg border"
                        disabled={(date) => date < new Date()}
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="time">Select Time</Label>
                    <Select value={formData.time} onValueChange={(value) => setFormData({ ...formData, time: value })}>
                      <SelectTrigger id="time">
                        <SelectValue placeholder="Choose a time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map((time) => (
                          <SelectItem key={time} value={time}>
                            {time}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}

              {/* Step 4: Customer Information */}
              {step === 4 && (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={formData.firstName}
                        onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={formData.lastName}
                        onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="notes">Special Requests (Optional)</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      rows={4}
                      placeholder="Any allergies, preferences, or special requests..."
                    />
                  </div>

                  {/* Summary */}
                  <Card className="bg-muted/50 border-none mt-6">
                    <CardContent className="p-4 space-y-2">
                      <h4 className="font-semibold mb-3">Booking Summary</h4>
                      <div className="text-sm space-y-1">
                        <p>
                          <span className="text-muted-foreground">Service:</span>{" "}
                          {services.find((s) => s.id === formData.service)?.name}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Therapist:</span>{" "}
                          {therapists.find((t) => t.id === formData.therapist)?.name}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Date:</span> {date?.toLocaleDateString()}
                        </p>
                        <p>
                          <span className="text-muted-foreground">Time:</span> {formData.time}
                        </p>
                        <p className="text-lg font-semibold pt-2">
                          <span className="text-muted-foreground font-normal">Total:</span>{" "}
                          {services.find((s) => s.id === formData.service)?.price}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </form>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-6">
                <Button variant="outline" onClick={handleBack} disabled={step === 1}>
                  Back
                </Button>
                {step < 4 ? (
                  <Button onClick={handleNext}>Next Step</Button>
                ) : (
                  <Button type="submit" onClick={handleSubmit}>
                    Confirm Booking
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
