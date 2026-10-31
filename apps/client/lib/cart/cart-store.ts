"use client"

import { create } from "zustand"
import { persist } from "zustand/middleware"

import {
  type CartItem,
  mergeCartItem,
  sanitizeCartItems,
} from "./cart-utils"

type CartStore = {
  items: CartItem[]
  addItem: (bookId: string, quantity: number, maxQuantity: number) => number
  setQuantity: (bookId: string, quantity: number) => void
  removeItem: (bookId: string) => void
  clear: () => void
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      addItem: (bookId, quantity, maxQuantity) => {
        let nextQuantity = 0
        set((state) => {
          const result = mergeCartItem(
            state.items,
            bookId,
            quantity,
            maxQuantity,
          )
          nextQuantity = result.quantity
          return { items: result.items }
        })
        return nextQuantity
      },
      setQuantity: (bookId, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.bookId !== bookId)
              : state.items.map((item) =>
                  item.bookId === bookId ? { ...item, quantity } : item,
                ),
        })),
      removeItem: (bookId) =>
        set((state) => ({
          items: state.items.filter((item) => item.bookId !== bookId),
        })),
      clear: () => set({ items: [] }),
    }),
    {
      name: "cart",
      version: 1,
      partialize: (state) => ({ items: state.items }),
      merge: (persisted, current) => ({
        ...current,
        items: sanitizeCartItems(
          (persisted as { items?: unknown } | undefined)?.items,
        ),
      }),
    },
  ),
)
