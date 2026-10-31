"use client"

import Image from "next/image"
import Link from "next/link"
import { Trash2 } from "lucide-react"

import type { Item } from "@workspace/types"
import { Button } from "@workspace/ui/components/button"
import { Card } from "@workspace/ui/components/card"

import {
  formatPrice,
  formatPriceMinorUnits,
} from "@/lib/format-price.util"

import { QuantityStepper } from "./quantity-stepper"

type CartItemCardProps = {
  book: Item | null
  quantity: number
  onQuantityChange: (next: number) => void
  onRemove: () => void
  notice?: string
}

export function CartItemCard({
  book,
  quantity,
  onQuantityChange,
  onRemove,
  notice,
}: CartItemCardProps) {
  const unavailable = !book || book.stock === 0

  return (
    <Card className={unavailable ? "opacity-60" : undefined}>
      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative aspect-3/4 w-full shrink-0 overflow-hidden rounded-md bg-muted sm:w-24">
          {book?.image ? (
            <Image
              alt={`غلاف كتاب ${book.title}`}
              className="object-cover"
              fill
              sizes="(min-width: 640px) 6rem, 100vw"
              src={book.image}
            />
          ) : (
            <div className="flex size-full items-center justify-center p-2 text-center text-xs text-muted-foreground">
              لا توجد صورة
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-2">
          {book ? (
            <Link
              className="line-clamp-2 text-lg font-semibold hover:text-primary"
              href={`/books/${book.id}`}
            >
              {book.title}
            </Link>
          ) : (
            <p className="text-lg font-semibold">كتاب غير متوفر</p>
          )}
          {book && (
            <>
              <p className="text-muted-foreground">
                {book.author ?? "مؤلف غير معروف"}
              </p>
              <p className="text-sm text-muted-foreground">
                سعر الوحدة: {formatPrice(book.price)}
              </p>
            </>
          )}

          {unavailable ? (
            <p className="font-medium text-destructive">غير متوفر حاليًا</p>
          ) : (
            <div className="flex flex-wrap items-center gap-4">
              <QuantityStepper
                max={book.stock}
                min={1}
                onChange={onQuantityChange}
                size="sm"
                value={quantity}
              />
              <p className="font-semibold">
                {formatPriceMinorUnits(
                  Math.round(Number(book.price) * 100) * quantity,
                )}
              </p>
            </div>
          )}
          {book && book.stock > 0 && book.stock <= 5 && (
            <p className="text-sm text-muted-foreground">
              متبقي {new Intl.NumberFormat("ar-EG").format(book.stock)} فقط
            </p>
          )}
          {notice && <p className="text-sm text-muted-foreground">{notice}</p>}
        </div>

        <Button
          aria-label="إزالة من السلة"
          className="self-start"
          onClick={onRemove}
          size="icon"
          type="button"
          variant="ghost"
        >
          <Trash2 aria-hidden="true" />
        </Button>
      </div>
    </Card>
  )
}
