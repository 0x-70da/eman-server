import type { Metadata } from "next"

import { OrderDetails } from "@/components/orders/order-details"

type Props = {
  params: Promise<{ id: string }>
  searchParams: Promise<{ paid?: string }>
}

export const metadata: Metadata = {
  title: "تفاصيل الطلب",
  robots: { index: false },
}

export const instant = false

export default async function OrderDetailsPage({ params, searchParams }: Props) {
  const { id } = await params
  const query = await searchParams

  return (
    <main className="container mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12">
      <OrderDetails orderId={id} justPaid={query.paid === "1"} />
    </main>
  )
}
