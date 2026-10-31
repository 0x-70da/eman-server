import type { Order, OrderStatus } from "@workspace/types"

const statusLabels: Record<OrderStatus, string> = {
  pending: "قيد الانتظار",
  confirmed: "مؤكد",
  shipped: "تم الشحن",
  delivered: "تم التسليم",
  cancelled: "ملغى",
}

const statusVariants: Record<
  OrderStatus,
  "default" | "secondary" | "destructive" | "outline"
> = {
  pending: "secondary",
  confirmed: "default",
  shipped: "default",
  delivered: "default",
  cancelled: "destructive",
}

export function getStatusLabel(status: OrderStatus) {
  return statusLabels[status] ?? "غير معروف"
}

export function getStatusBadgeVariant(status: string) {
  return status in statusVariants
    ? statusVariants[status as OrderStatus]
    : "outline"
}

export function canCancelOrder(order: Pick<Order, "status">) {
  return order.status === "pending" || order.status === "confirmed"
}

export function formatOrderNumber(id: string) {
  return `#${id.slice(0, 8).toUpperCase()}`
}

export function formatOrderDate(value: string | Date) {
  return new Intl.DateTimeFormat("ar-EG", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value))
}
