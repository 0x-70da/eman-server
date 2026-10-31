import { Card } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"

import { formatPriceMinorUnits } from "@/lib/format-price.util"

type OrderSummaryProps = {
  itemCount: number
  subtotal: number
}

export function OrderSummary({ itemCount, subtotal }: OrderSummaryProps) {
  const number = new Intl.NumberFormat("ar-EG")

  return (
    <Card className="space-y-4 lg:sticky lg:top-16">
      <h2 className="text-xl font-semibold">ملخص الطلب</h2>
      <div className="flex justify-between gap-4 text-sm">
        <span>عدد المنتجات</span>
        <span>{number.format(itemCount)}</span>
      </div>
      <div className="flex justify-between gap-4 text-sm">
        <span>المجموع الفرعي</span>
        <span>{formatPriceMinorUnits(subtotal)}</span>
      </div>
      <div className="flex justify-between gap-4 text-sm text-muted-foreground">
        <span>الشحن</span>
        <span>يُحسب عند إنشاء الطلب</span>
      </div>
      <Separator />
      <div className="flex justify-between gap-4 text-lg font-bold">
        <span>الإجمالي المتوقع</span>
        <span>{formatPriceMinorUnits(subtotal)}</span>
      </div>
    </Card>
  )
}
