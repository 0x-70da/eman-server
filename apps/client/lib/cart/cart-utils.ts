import type { CreateOrderRequestData, Item } from "@workspace/types"

export type CartItem = CreateOrderRequestData["items"][number]

export type CartTotals = {
  itemCount: number
  distinctCount: number
  subtotalMinorUnits: number
}

export function sanitizeCartItems(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return []

  const seen = new Set<string>()
  const items: CartItem[] = []

  for (const item of value) {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof (item as { bookId?: unknown }).bookId !== "string" ||
      typeof (item as { quantity?: unknown }).quantity !== "number" ||
      !Number.isInteger((item as { quantity: number }).quantity) ||
      (item as { quantity: number }).quantity <= 0
    ) {
      continue
    }

    const bookId = (item as { bookId: string }).bookId
    if (seen.has(bookId)) continue

    seen.add(bookId)
    items.push({
      bookId,
      quantity: (item as { quantity: number }).quantity,
    })
  }

  return items
}

export function mergeCartItem(
  items: CartItem[],
  bookId: string,
  quantity: number,
  maxQuantity: number,
) {
  const safeMax = Math.max(0, Math.floor(maxQuantity))
  const safeQuantity = Math.max(0, Math.floor(quantity))
  const existing = items.find((item) => item.bookId === bookId)
  const nextQuantity = Math.min(
    safeMax,
    (existing?.quantity ?? 0) + safeQuantity,
  )

  if (nextQuantity <= 0) {
    return {
      items: items.filter((item) => item.bookId !== bookId),
      quantity: 0,
    }
  }

  return {
    items: [
      ...items.filter((item) => item.bookId !== bookId),
      { bookId, quantity: nextQuantity },
    ],
    quantity: nextQuantity,
  }
}

function toMinorUnits(price: string) {
  const parsed = Number(price)
  return Number.isFinite(parsed) ? Math.round(parsed * 100) : 0
}

export function calculateCartTotals(
  items: CartItem[],
  booksById: ReadonlyMap<string, Item>,
): CartTotals {
  return items.reduce<CartTotals>(
    (totals, item) => {
      const book = booksById.get(item.bookId)
      if (!book || book.stock <= 0) return totals

      const quantity = Math.min(item.quantity, book.stock)
      return {
        itemCount: totals.itemCount + quantity,
        distinctCount: totals.distinctCount + 1,
        subtotalMinorUnits:
          totals.subtotalMinorUnits +
          toMinorUnits(book.price) * quantity,
      }
    },
    { itemCount: 0, distinctCount: 0, subtotalMinorUnits: 0 },
  )
}
