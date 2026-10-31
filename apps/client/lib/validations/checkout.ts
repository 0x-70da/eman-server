import { z } from "zod"

import type { PaymentProviders } from "@workspace/types"

const normalizePhone = (value: string) =>
  value
    .replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[\s-]/g, "")

export const checkoutSchema = z.object({
  shippingAddress: z
    .string()
    .trim()
    .min(8, { error: "العنوان قصير جدًا" })
    .max(300, { error: "العنوان طويل جدًا" }),
  shippingCity: z
    .string()
    .trim()
    .min(2, { error: "المدينة مطلوبة" })
    .max(100, { error: "اسم المدينة طويل جدًا" }),
  shippingPhone: z
    .string()
    .transform(normalizePhone)
    .refine((value) => /^01[0125]\d{8}$/.test(value), {
      error: "أدخل رقم هاتف مصري صحيح",
    }),
  notes: z
    .string()
    .trim()
    .max(500, { error: "الملاحظات طويلة جدًا" })
    .optional(),
  paymentProvider: z
    .literal("stripe" satisfies PaymentProviders, {
      error: "طريقة الدفع غير صحيحة",
    }),
})

export type CheckoutFormValues = z.infer<typeof checkoutSchema>
