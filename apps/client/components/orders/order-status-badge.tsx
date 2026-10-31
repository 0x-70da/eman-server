import type { OrderStatus } from "@workspace/types"
import { Badge } from "@workspace/ui/components/badge"

import {
  getStatusBadgeVariant,
  getStatusLabel,
} from "@/lib/orders/order-status"

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <Badge variant={getStatusBadgeVariant(status)}>
      {getStatusLabel(status)}
    </Badge>
  )
}
