"use client"

import Link from "next/link"
import { useMemo } from "react"

import { Button } from "@workspace/ui/components/button"
import { Card } from "@workspace/ui/components/card"
import { Skeleton } from "@workspace/ui/components/skeleton"

import { useCart } from "@/lib/cart/cart-store"
import { calculateCartTotals } from "@/lib/cart/cart-utils"
import { useCartBooks } from "@/lib/cart/use-cart-books"
import { useCartHydrated } from "@/lib/cart/use-cart-hydrated"
import { authClient } from "@/lib/auth-client"

import { CartEmpty } from "../cart/cart-empty"
import { CheckoutForm } from "./checkout-form"
import { OrderSummary } from "./order-summary"

export function CheckoutContent() {
  const hydrated = useCartHydrated()
  const items = useCart((state) => state.items)
  const { data: session, isPending: sessionPending } = authClient.useSession()
  const ids = useMemo(() => items.map((item) => item.bookId), [items])
  const booksResult = useCartBooks(ids)
  const booksById = useMemo(
    () => new Map(booksResult.books.map((book) => [book.id, book])),
    [booksResult.books],
  )
  const availableItems = items.flatMap((item) => {
    const book = booksById.get(item.bookId)
    if (!book || book.stock === 0) return []
    return [{ bookId: item.bookId, quantity: Math.min(item.quantity, book.stock) }]
  })
  const totals = calculateCartTotals(availableItems, booksById)

  if (!hydrated || sessionPending || booksResult.isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-64 w-full" />
      </div>
    )
  }

  if (!session?.user) {
    return (
      <Card className="space-y-4 p-6 text-center">
        <p>يجب تسجيل الدخول لإتمام الطلب.</p>
        <Button render={<Link href="/login?callbackUrl=%2Fcheckout" />}>
          تسجيل الدخول
        </Button>
      </Card>
    )
  }

  if (items.length === 0 || availableItems.length === 0) {
    return <CartEmpty />
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">إتمام الطلب</h1>
      {booksResult.error && (
        <p className="text-destructive">{booksResult.error}</p>
      )}
      <div className="grid gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CheckoutForm
            items={availableItems}
            onStockError={booksResult.retry}
          />
        </Card>
        <OrderSummary
          itemCount={totals.itemCount}
          subtotal={totals.subtotalMinorUnits}
        />
      </div>
    </div>
  )
}
