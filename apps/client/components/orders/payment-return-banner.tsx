"use client"

import Link from "next/link"

import { Alert } from "@workspace/ui/components/alert"

type PaymentReturnBannerProps = {
  state: "paid" | "pending" | "timeout"
}

export function PaymentReturnBanner({ state }: PaymentReturnBannerProps) {
  if (state === "paid") {
    return (
      <Alert aria-live="polite" className="border-primary text-primary">
        تم الدفع بنجاح، شكرًا لطلبك
      </Alert>
    )
  }

  if (state === "pending") {
    return <Alert aria-live="polite">نتحقق من حالة الدفع...</Alert>
  }

  return (
    <Alert aria-live="polite">
      لم يصلنا تأكيد الدفع بعد. سيتم تحديث حالة الطلب تلقائيًا فور وصوله، يمكنك{" "}
      <Link className="text-primary underline-offset-4 hover:underline" href="/orders">
        مراجعة طلباتك
      </Link>{" "}
      لاحقًا.
    </Alert>
  )
}
