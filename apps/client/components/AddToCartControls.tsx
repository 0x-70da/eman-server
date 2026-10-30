"use client"

import { Minus, Plus } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

import { cn } from "@/lib/utils"

type AddToCartControlsProps = {
  bookId: string
  stock: number
  className?: string
}

export default function AddToCartControls({
  bookId,
  stock,
  className,
}: AddToCartControlsProps) {
  const isOutOfStock = stock === 0

  return (
    <div
      className={cn("relative z-10 flex items-center gap-2", className)}
      data-book-id={bookId}
    >
      <Button
        aria-label="تقليل الكمية"
        disabled={isOutOfStock}
        size="icon"
        type="button"
        variant="outline"
      >
        <Minus />
      </Button>
      <span aria-label="الكمية" className="min-w-6 text-center">
        1
      </span>
      <Button
        aria-label="زيادة الكمية"
        disabled={isOutOfStock}
        size="icon"
        type="button"
        variant="outline"
      >
        <Plus />
      </Button>
      <Button
        className="ms-auto"
        disabled={isOutOfStock}
        type="button"
      >
        {isOutOfStock ? "نفدت الكمية" : "أضف إلى السلة"}
      </Button>
    </div>
  )
}
