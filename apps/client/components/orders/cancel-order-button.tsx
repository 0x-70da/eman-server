"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { toast } from "@workspace/ui/components/sonner"

import { Button } from "@workspace/ui/components/button"
import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@workspace/ui/components/alert-dialog"
import type { Order } from "@workspace/types"

import { post } from "@/lib/api"
import { canCancelOrder } from "@/lib/orders/order-status"

export function CancelOrderButton({ order }: { order: Order }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!canCancelOrder(order)) return null

  async function handleCancel() {
    setIsSubmitting(true)
    const response = await post(`/orders/${order.id}/cancel`)
    setIsSubmitting(false)

    if (response.status === 401) {
      toast.error("انتهت جلسة الدخول. يرجى تسجيل الدخول مرة أخرى.")
      return
    }

    if (!response.ok) {
      toast.error(
        response.status === 409
          ? "لا يمكن إلغاء هذا الطلب لأن حالته تغيّرت"
          : "تعذر إلغاء الطلب، حاول مرة أخرى",
      )
      setOpen(false)
      router.refresh()
      return
    }

    toast.success("تم إلغاء الطلب")
    setOpen(false)
    router.refresh()
  }

  const refundNotice =
    order.status === "confirmed" && order.paymentStatus === "succeeded"
      ? " سيتم استرداد المبلغ المدفوع."
      : ""

  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogTrigger
        render={
          <Button size="sm" type="button" variant="destructive">
            إلغاء الطلب
          </Button>
        }
      />
      <AlertDialogContent>
        <AlertDialogTitle>هل تريد إلغاء هذا الطلب؟</AlertDialogTitle>
        <AlertDialogDescription>
          لا يمكن التراجع عن هذا الإجراء.{refundNotice}
        </AlertDialogDescription>
        <div className="mt-6 flex justify-end gap-2">
          <AlertDialogClose
            render={
              <Button disabled={isSubmitting} type="button" variant="outline">
                تراجع
              </Button>
            }
          />
          <Button
            disabled={isSubmitting}
            onClick={handleCancel}
            type="button"
            variant="destructive"
          >
            {isSubmitting && <Loader2 className="animate-spin" />}
            تأكيد الإلغاء
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  )
}
