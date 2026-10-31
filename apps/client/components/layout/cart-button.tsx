"use client"

import Link from "next/link"
import { ShoppingCart } from "lucide-react"

import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"

import { useCart } from "@/lib/cart/cart-store"
import { useCartHydrated } from "@/lib/cart/use-cart-hydrated"

export default function CartButton() {
  const hydrated = useCartHydrated()
  const totalQuantity = useCart((state) =>
    state.items.reduce((total, item) => total + item.quantity, 0),
  )
  const label = totalQuantity > 99 ? "99+" : new Intl.NumberFormat("ar-EG").format(totalQuantity)

  return (
    <span className="relative">
      <Button
        aria-label="السلة"
        render={<Link href="/cart" />}
        size="icon"
        variant="ghost"
      >
        <ShoppingCart aria-hidden="true" />
      </Button>
      {hydrated && totalQuantity > 0 && (
        <Badge
          aria-label={`عدد المنتجات في السلة: ${label}`}
          className="absolute -end-1 -top-1"
          variant="destructive"
        >
          {label}
        </Badge>
      )}
    </span>
  )
}
