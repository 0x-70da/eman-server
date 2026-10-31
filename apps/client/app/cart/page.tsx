import type { Metadata } from "next"

import { CartContent } from "@/components/cart/cart-content"

export const metadata: Metadata = {
  title: "سلة المشتريات",
  robots: { index: false },
}

export const instant = false

export default function CartPage() {
  return (
    <main className="container mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <CartContent />
    </main>
  )
}
