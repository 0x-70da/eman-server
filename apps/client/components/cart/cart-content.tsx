"use client"

import { useEffect, useMemo, useState } from "react"

import { Button } from "@workspace/ui/components/button"
import { Skeleton } from "@workspace/ui/components/skeleton"

import { useCart } from "@/lib/cart/cart-store"
import { calculateCartTotals } from "@/lib/cart/cart-utils"
import { useCartBooks } from "@/lib/cart/use-cart-books"
import { useCartHydrated } from "@/lib/cart/use-cart-hydrated"
import { authClient } from "@/lib/auth-client"
import { buildLoginUrl } from "@/lib/auth/redirect"

import { CartEmpty } from "./cart-empty"
import { CartItemCard } from "./cart-item-card"
import { CartSummary } from "./cart-summary"

function CartLoading() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-8 w-40" />
      <Skeleton className="h-32 w-full" />
      <Skeleton className="h-32 w-full" />
    </div>
  )
}

export function CartContent() {
  const hydrated = useCartHydrated()
  const items = useCart((state) => state.items)
  const setQuantity = useCart((state) => state.setQuantity)
  const removeItem = useCart((state) => state.removeItem)
  const clear = useCart((state) => state.clear)
  const { data: session, isPending: sessionPending } = authClient.useSession()
  const [adjustedIds, setAdjustedIds] = useState<Set<string>>(new Set())
  const bookIds = useMemo(() => items.map((item) => item.bookId), [items])
  const { books, isLoading, error, retry } =
    useCartBooks(bookIds)
  const booksById = useMemo(
    () => new Map(books.map((book) => [book.id, book])),
    [books],
  )
  const totals = useMemo(
    () => calculateCartTotals(items, booksById),
    [items, booksById],
  )
  const checkoutHref = session?.user ? "/checkout" : buildLoginUrl("/checkout")

  function handleRemove(bookId: string) {
    removeItem(bookId)
    setAdjustedIds((current) => {
      const next = new Set(current)
      next.delete(bookId)
      return next
    })
  }

  function handleClear() {
    clear()
    setAdjustedIds(new Set())
  }

  useEffect(() => {
    for (const item of items) {
      const book = booksById.get(item.bookId)
      if (book && book.stock > 0 && item.quantity > book.stock) {
        setAdjustedIds((current) => new Set(current).add(item.bookId))
        setQuantity(item.bookId, book.stock)
      }
    }
  }, [items, booksById, setQuantity])

  if (!hydrated || isLoading) return <CartLoading />
  if (items.length === 0) return <CartEmpty />

  if (error) {
    return (
      <div className="flex flex-col items-center gap-4 py-16 text-center">
        <p className="text-destructive">{error}</p>
        <Button onClick={retry} type="button" variant="outline">
          حاول مرة أخرى
        </Button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">سلة المشتريات</h1>
        <p className="mt-2 text-muted-foreground">
          {new Intl.NumberFormat("ar-EG").format(totals.itemCount)} منتجات
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {items.map((item) => {
            const book = booksById.get(item.bookId) ?? null
            const quantity = book ? Math.min(item.quantity, book.stock) : item.quantity

            return (
              <CartItemCard
                book={book}
                key={item.bookId}
                notice={
                  adjustedIds.has(item.bookId)
                    ? "تم تعديل الكمية حسب المتوفر"
                    : undefined
                }
                onQuantityChange={(next) =>
                  setQuantity(item.bookId, Math.min(next, book?.stock ?? next))
                }
                onRemove={() => handleRemove(item.bookId)}
                quantity={quantity}
              />
            )
          })}
        </div>
        <CartSummary
          checkoutDisabled={totals.distinctCount === 0}
          checkoutHref={checkoutHref}
          distinctCount={totals.distinctCount}
          itemCount={totals.itemCount}
          onClear={handleClear}
          sessionPending={sessionPending}
          subtotal={totals.subtotalMinorUnits}
        />
      </div>
    </div>
  )
}
