import type { Metadata } from "next"

import { CheckoutContent } from "@/components/checkout/checkout-content"

export const metadata: Metadata = {
  title: "إتمام الطلب",
  robots: { index: false },
}

export const instant = false

export default function CheckoutPage() {
  return (
    <main className="container mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <CheckoutContent />
    </main>
  )
}
