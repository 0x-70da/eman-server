"use client"

import { useForm, type ControllerRenderProps } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"

import type {
  CreateOrderRequestData,
  CreateOrderResponseData,
} from "@workspace/types"
import { Alert } from "@workspace/ui/components/alert"
import { Button } from "@workspace/ui/components/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form"
import { Input } from "@workspace/ui/components/input"
import { Textarea } from "@workspace/ui/components/textarea"

import { post } from "@/lib/api"
import { buildLoginUrl } from "@/lib/auth/redirect"
import {
  checkoutSchema,
  type CheckoutFormValues,
} from "@/lib/validations/checkout"

type CheckoutFormProps = {
  items: CreateOrderRequestData["items"]
  onStockError: () => void
}

function isArabicSafe(value: string) {
  return /^[\u0600-\u06ff\s،.!؟:؛()0-9-]+$/.test(value)
}

export function CheckoutForm({ items, onStockError }: CheckoutFormProps) {
  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      shippingAddress: "",
      shippingCity: "",
      shippingPhone: "",
      notes: "",
      paymentProvider: "stripe",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  })

  async function onSubmit(values: CheckoutFormValues) {
    form.clearErrors("root")
    try {
      const payload: CreateOrderRequestData = { ...values, items }
      const response = await post<
        CreateOrderResponseData,
        CreateOrderRequestData
      >("/orders", payload)

      if (response.status === 401) {
        window.location.assign(buildLoginUrl("/checkout"))
        return
      }

      if (!response.ok || !response.data?.checkoutUrl) {
        if (response.status === 409) onStockError()
        const message = response.message ?? ""
        form.setError("root", {
          message:
            isArabicSafe(message) && message
              ? message
              : "تعذر إنشاء الطلب. تحقق من البيانات وحاول مرة أخرى.",
        })
        return
      }

      window.location.assign(response.data.checkoutUrl)
    } catch {
      form.setError("root", {
        message: "تعذر الاتصال بالخادم. حاول مرة أخرى.",
      })
    }
  }

  return (
    <Form {...form}>
      <form
        className="space-y-5"
        onSubmit={form.handleSubmit(onSubmit)}
      >
        <FormField
          control={form.control}
          name="shippingAddress"
          render={({ field }: { field: ControllerRenderProps<CheckoutFormValues, "shippingAddress"> }) => (
            <FormItem>
              <FormLabel htmlFor="shipping-address">عنوان الشحن</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  id="shipping-address"
                  placeholder="أدخل عنوان الشحن بالتفصيل"
                />
              </FormControl>
              <FormMessage id="shippingAddress" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="shippingCity"
          render={({ field }: { field: ControllerRenderProps<CheckoutFormValues, "shippingCity"> }) => (
            <FormItem>
              <FormLabel htmlFor="shipping-city">المدينة</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  id="shipping-city"
                  placeholder="أدخل المدينة"
                />
              </FormControl>
              <FormMessage id="shippingCity" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="shippingPhone"
          render={({ field }: { field: ControllerRenderProps<CheckoutFormValues, "shippingPhone"> }) => (
            <FormItem>
              <FormLabel htmlFor="shipping-phone">رقم الهاتف</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="tel"
                  dir="ltr"
                  id="shipping-phone"
                  inputMode="tel"
                  placeholder="01012345678"
                />
              </FormControl>
              <FormMessage id="shippingPhone" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="notes"
          render={({ field }: { field: ControllerRenderProps<CheckoutFormValues, "notes"> }) => (
            <FormItem>
              <FormLabel htmlFor="shipping-notes">ملاحظات إضافية</FormLabel>
              <FormControl>
                <Textarea
                  {...field}
                  id="shipping-notes"
                  placeholder="ملاحظات للتوصيل (اختياري)"
                />
              </FormControl>
              <FormMessage id="notes" />
            </FormItem>
          )}
        />
        <p className="text-sm text-muted-foreground">
          سيتم تحويلك إلى صفحة Stripe الآمنة لإتمام الدفع.
        </p>
        {form.formState.errors.root?.message && (
          <Alert className="text-destructive">
            {form.formState.errors.root.message}
          </Alert>
        )}
        <Button
          className="w-full"
          disabled={form.formState.isSubmitting}
          type="submit"
        >
          {form.formState.isSubmitting && (
            <Loader2 aria-hidden="true" className="animate-spin" />
          )}
          {form.formState.isSubmitting
            ? "جارٍ تحويلك إلى صفحة الدفع..."
            : "المتابعة إلى الدفع"}
        </Button>
      </form>
    </Form>
  )
}
