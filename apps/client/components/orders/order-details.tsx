"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import type { GetOrderDetailsResponseData } from "@workspace/types"
import { Badge } from "@workspace/ui/components/badge"
import { Card } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"

import { get } from "@/lib/api"
import { buildLoginUrl } from "@/lib/auth/redirect"
import { useCart } from "@/lib/cart/cart-store"
import { formatPrice } from "@/lib/format-price.util"
import { formatOrderDate, formatOrderNumber } from "@/lib/orders/order-status"

import { CancelOrderButton } from "./cancel-order-button"
import { OrderStatusBadge } from "./order-status-badge"
import { PaymentReturnBanner } from "./payment-return-banner"

type OrderDetailsProps = {
  orderId: string
  justPaid: boolean
}

export function OrderDetails({ orderId, justPaid }: OrderDetailsProps) {
  const router = useRouter()
  const [details, setDetails] = useState<GetOrderDetailsResponseData | null>(null)
  const [error, setError] = useState(false)
  const [paymentState, setPaymentState] = useState<
    "paid" | "pending" | "timeout" | null
  >(justPaid ? "pending" : null)
  const clearCart = useCart((state) => state.clear)

  useEffect(() => {
    let cancelled = false
    let attempts = 0

    async function load() {
      const response = await get<GetOrderDetailsResponseData>(
        `/orders/${encodeURIComponent(orderId)}`,
      )
      if (cancelled) return
      if (response.status === 401) {
        window.location.assign(buildLoginUrl(`/orders/${orderId}`))
        return
      }
      if (response.status === 404) {
        setError(true)
        return
      }
      if (!response.ok || !response.data) {
        setError(true)
        return
      }

      setDetails(response.data)
      const paid = response.data.payment?.status === "succeeded"
      if (justPaid && paid) {
        setPaymentState("paid")
        clearCart()
      } else if (justPaid && !paid) {
        setPaymentState("pending")
      }

      if (justPaid && !paid && attempts < 10) {
        attempts += 1
        window.setTimeout(load, 3000)
      } else if (justPaid && !paid) {
        setPaymentState("timeout")
      }
    }

    void load()
    return () => {
      cancelled = true
    }
  }, [clearCart, justPaid, orderId])

  useEffect(() => {
    if (justPaid) router.replace(`/orders/${orderId}`)
  }, [justPaid, orderId, router])

  if (error) return <p className="py-16 text-center">تعذر العثور على الطلب.</p>
  if (!details) return <p className="py-16 text-center">جارٍ تحميل الطلب...</p>

  const { order, orderItems, payment } = details

  return (
    <div className="space-y-6">
      {paymentState && <PaymentReturnBanner state={paymentState} />}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">{formatOrderNumber(order.id)}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {formatOrderDate(order.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <OrderStatusBadge status={order.status} />
          <Badge variant="outline">
            الدفع: {payment?.status === "succeeded" ? "تم الدفع" : "قيد الانتظار"}
          </Badge>
        </div>
      </div>
      <Card className="space-y-4">
        <h2 className="text-xl font-semibold">المنتجات</h2>
        {orderItems.map((item) => (
          <div className="flex items-center justify-between gap-4" key={item.id}>
            <div className="min-w-0">
              {item.bookId ? (
                <Link
                  className="font-medium hover:text-primary"
                  href={`/books/${item.bookId}`}
                >
                  {item.bookTitle}
                </Link>
              ) : (
                <p className="font-medium">{item.bookTitle}</p>
              )}
              <p className="text-sm text-muted-foreground">
                الكمية: {new Intl.NumberFormat("ar-EG").format(item.quantity)} · سعر الوحدة:{" "}
                {formatPrice(item.unitPrice)}
              </p>
            </div>
            <span className="font-semibold">{formatPrice(item.lineTotal)}</span>
          </div>
        ))}
        <Separator />
        <div className="flex justify-between gap-4">
          <span>المجموع الفرعي</span>
          <span>{formatPrice(order.subtotal)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span>الشحن</span>
          <span>{formatPrice(order.shippingCost)}</span>
        </div>
        <div className="flex justify-between gap-4 text-lg font-bold">
          <span>الإجمالي</span>
          <span>{formatPrice(order.total)}</span>
        </div>
      </Card>
      <Card className="space-y-3">
        <h2 className="text-xl font-semibold">بيانات الشحن</h2>
        <p>العنوان: {order.shippingAddress}</p>
        <p>المدينة: {order.shippingCity}</p>
        <p dir="ltr" className="text-end">الهاتف: {order.shippingPhone}</p>
        {order.notes && <p>ملاحظات: {order.notes}</p>}
      </Card>
      <div className="flex justify-end">
        <CancelOrderButton order={order} />
      </div>
    </div>
  )
}
