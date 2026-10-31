"use client"

import { useEffect, useState } from "react"

import { Button } from "@workspace/ui/components/button"
import { toast } from "@workspace/ui/components/sonner"

import { useCart } from "@/lib/cart/cart-store"
import { useCartHydrated } from "@/lib/cart/use-cart-hydrated"
import { cn } from "@/lib/utils"

import { QuantityStepper } from "./cart/quantity-stepper"

type AddToCartControlsProps = {
  bookId: string
  stock: number
  className?: string
  size?: "default" | "sm"
}

export default function AddToCartControls({
  bookId,
  stock,
  className,
  size = "default",
}: AddToCartControlsProps) {
  const [quantity, setQuantity] = useState(1)
  const hydrated = useCartHydrated()
  const cartQuantity =
    useCart((state) => state.items.find((item) => item.bookId === bookId)?.quantity) ??
    0
  const addItem = useCart((state) => state.addItem)
  const isOutOfStock = stock === 0
  const remaining = Math.max(0, stock - cartQuantity)
  const isAtStockLimit = hydrated && remaining === 0 && !isOutOfStock

  useEffect(() => {
    setQuantity((current) => Math.min(Math.max(current, 1), Math.max(remaining, 1)))
  }, [remaining])

  function handleAdd() {
    const resultingQuantity = addItem(bookId, quantity, stock)
    if (resultingQuantity <= cartQuantity) return

    toast.success("تمت إضافة الكتاب إلى السلة")
    setQuantity(1)
  }

  return (
    <div
      className={cn("relative z-10 flex items-center gap-2", className)}
      data-book-id={bookId}
    >
      <QuantityStepper
        disabled={isOutOfStock || isAtStockLimit || !hydrated}
        max={Math.max(remaining, 1)}
        min={1}
        onChange={setQuantity}
        size={size}
        value={quantity}
      />
      <Button
        className="ms-auto"
        disabled={isOutOfStock || isAtStockLimit || !hydrated}
        onClick={handleAdd}
        size={size}
        type="button"
      >
        {isOutOfStock
          ? "نفدت الكمية"
          : isAtStockLimit
            ? "وصلت للحد الأقصى المتاح"
            : "أضف إلى السلة"}
      </Button>
    </div>
  )
}
