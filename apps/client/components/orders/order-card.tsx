import Link from "next/link"

import type { Order } from "@workspace/types"
import { Button } from "@workspace/ui/components/button"
import { Card } from "@workspace/ui/components/card"

import { formatPrice } from "@/lib/format-price.util"
import {
  formatOrderDate,
  formatOrderNumber,
} from "@/lib/orders/order-status"

import { CancelOrderButton } from "./cancel-order-button"
import { OrderStatusBadge } from "./order-status-badge"

export function OrderCard({ order }: { order: Order }) {
  return (
    <Card className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <p className="font-semibold">{formatOrderNumber(order.id)}</p>
          <p className="text-sm text-muted-foreground">
            {formatOrderDate(order.createdAt)}
          </p>
        </div>
        <OrderStatusBadge status={order.status} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span>الإجمالي: {formatPrice(order.total)}</span>
        <div className="flex items-center gap-2">
          <Button render={<Link href={`/orders/${order.id}`} />} size="sm" variant="outline">
            عرض التفاصيل
          </Button>
          <CancelOrderButton order={order} />
        </div>
      </div>
    </Card>
  )
}
