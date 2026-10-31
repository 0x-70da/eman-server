"use client"

import Link from "next/link"
import { Loader2 } from "lucide-react"

import { Button } from "@workspace/ui/components/button"
import { Card } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"

import { formatPriceMinorUnits } from "@/lib/format-price.util"

type CartSummaryProps = {
  itemCount: number
  distinctCount: number
  subtotal: number
  checkoutDisabled: boolean
  checkoutHref: string | null
  sessionPending: boolean
  onClear: () => void
}

export function CartSummary({
  itemCount,
  distinctCount,
  subtotal,
  checkoutDisabled,
  checkoutHref,
  sessionPending,
  onClear,
}: CartSummaryProps) {
  return (
    <Card className="space-y-4 lg:sticky lg:top-16">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">ملخص الطلب</h2>
        <span className="text-sm text-muted-foreground">
          {new Intl.NumberFormat("ar-EG").format(distinctCount)} منتجات
        </span>
      </div>
      <div className="space-y-3 text-sm">
        <div className="flex justify-between gap-4">
          <span>عدد المنتجات</span>
          <span>{new Intl.NumberFormat("ar-EG").format(itemCount)}</span>
        </div>
        <div className="flex justify-between gap-4">
          <span>المجموع الفرعي</span>
          <span>{formatPriceMinorUnits(subtotal)}</span>
        </div>
        <div className="flex justify-between gap-4 text-muted-foreground">
          <span>الشحن</span>
          <span>يُحسب عند إتمام الطلب</span>
        </div>
      </div>
      <Separator />
      <div className="flex justify-between gap-4 text-lg font-bold">
        <span>الإجمالي</span>
        <span>{formatPriceMinorUnits(subtotal)}</span>
      </div>
      <Button
        className="w-full"
        disabled={checkoutDisabled || sessionPending || !checkoutHref}
        render={checkoutHref ? <Link href={checkoutHref} /> : undefined}
        type="button"
      >
        {sessionPending && <Loader2 aria-hidden="true" className="animate-spin" />}
        إتمام الطلب
      </Button>
      <Button className="w-full" onClick={onClear} type="button" variant="ghost">
        تفريغ السلة
      </Button>
    </Card>
  )
}
