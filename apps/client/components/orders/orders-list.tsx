"use client"

import { useEffect, useState } from "react"

import type { Order } from "@workspace/types"
import { Button } from "@workspace/ui/components/button"
import { Skeleton } from "@workspace/ui/components/skeleton"

import { get } from "@/lib/api"
import { buildLoginUrl } from "@/lib/auth/redirect"

import { OrderCard } from "./order-card"

export function OrdersList() {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    let cancelled = false
    setIsLoading(true)
    get<Order[]>("/orders")
      .then((response) => {
        if (cancelled) return
        if (response.status === 401) {
          window.location.assign(buildLoginUrl("/orders"))
          return
        }
        if (!response.ok || !response.data) {
          throw new Error("تعذر تحميل الطلبات")
        }
        setOrders(
          [...response.data].sort(
            (a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
          ),
        )
        setError(null)
        setIsLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setError("تعذر تحميل الطلبات. حاول مرة أخرى.")
        setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [retry])

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-28 w-full" />
        <Skeleton className="h-28 w-full" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-4 text-center">
        <p className="text-destructive">{error}</p>
        <Button onClick={() => setRetry((value) => value + 1)} type="button">
          حاول مرة أخرى
        </Button>
      </div>
    )
  }

  if (orders.length === 0) {
    return <p className="py-16 text-center">لا توجد طلبات بعد</p>
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => <OrderCard key={order.id} order={order} />)}
    </div>
  )
}
