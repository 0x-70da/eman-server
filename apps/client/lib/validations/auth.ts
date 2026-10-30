import { z } from "zod"

const MIN_PASSWORD_LENGTH = 8

export const loginSchema = z.object({
  email: z.email({ error: "البريد الإلكتروني غير صالح" }),
  password: z.string().min(1, { error: "كلمة المرور مطلوبة" }),
})

export const signupSchema = z
  .object({
    name: z.string().trim().min(1, { error: "الاسم مطلوب" }),
    email: z.email({ error: "البريد الإلكتروني غير صالح" }),
    password: z
      .string()
      .min(MIN_PASSWORD_LENGTH, { error: "كلمة المرور قصيرة جدًا" }),
    confirmPassword: z
      .string()
      .min(1, { error: "يرجى تأكيد كلمة المرور" }),
  })
  .refine((values) => values.password === values.confirmPassword, {
    error: "كلمتا المرور غير متطابقتين",
    path: ["confirmPassword"],
  })

export type LoginFormValues = z.infer<typeof loginSchema>
export type SignupFormValues = z.infer<typeof signupSchema>
