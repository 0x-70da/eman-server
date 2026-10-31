import type { Metadata } from "next"

import { OrdersList } from "@/components/orders/orders-list"

export const metadata: Metadata = {
  title: "طلباتي",
  robots: { index: false },
}

export const instant = false

export default function OrdersPage() {
  return (
    <main className="container mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="mb-6 text-3xl font-bold">طلباتي</h1>
      <OrdersList />
    </main>
  )
}
