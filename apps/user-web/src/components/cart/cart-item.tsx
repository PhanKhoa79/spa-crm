"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useCart, type CartItem as CartItemType } from "@/lib/cart-context"

interface CartItemProps {
  item: CartItemType
}

export function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart()

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex gap-4">
          <Link
            href={`/products/${item.id}`}
            className="relative w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-secondary/20"
          >
            <Image src={item.image || "/placeholder.svg"} alt={item.name} fill className="object-cover" />
          </Link>

          <div className="flex-1 min-w-0">
            <Link href={`/products/${item.id}`}>
              <h3 className="font-semibold text-foreground hover:text-primary transition-colors line-clamp-1">
                {item.name}
              </h3>
            </Link>
            <p className="text-sm text-muted-foreground mt-1">{item.category}</p>
            <p className="text-lg font-semibold text-foreground mt-2">${item.price.toFixed(2)}</p>
          </div>

          <div className="flex flex-col items-end justify-between">
            <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)} className="text-destructive">
              <Trash2 className="h-4 w-4" />
            </Button>

            <div className="flex items-center border rounded-lg">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                disabled={item.quantity <= 1}
              >
                <Minus className="h-3 w-3" />
              </Button>
              <span className="px-3 py-1 text-sm font-medium min-w-[2rem] text-center">{item.quantity}</span>
              <Button variant="ghost" size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                <Plus className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
