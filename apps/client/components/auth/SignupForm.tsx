"use client"

import Link from "next/link"
import { Loader2 } from "lucide-react"
import { useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useForm, type ControllerRenderProps } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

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

import { authClient } from "@/lib/auth-client"
import {
  signupSchema,
  type SignupFormValues,
} from "@/lib/validations/auth"

import { getAuthErrorMessage } from "./AuthError"

function getSafeCallbackUrl(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/"
}

export default function SignupForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, isPending: isSessionPending } = authClient.useSession()
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
    reValidateMode: "onChange",
  })

  useEffect(() => {
    if (!isSessionPending && session?.user) router.replace("/")
  }, [isSessionPending, router, session])

  async function onSubmit({
    confirmPassword: _confirmPassword,
    ...values
  }: SignupFormValues) {
    form.clearErrors("root")
    const result = await authClient.signUp.email(values)

    if (result.error) {
      form.setError("root", { message: getAuthErrorMessage(result.error) })
      return
    }

    router.push(getSafeCallbackUrl(searchParams.get("callbackUrl")))
    router.refresh()
  }

  if (session?.user) return null

  return (
    <Form {...form}>
      <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="name"
          render={({
            field,
          }: {
            field: ControllerRenderProps<SignupFormValues, "name">
          }) => (
            <FormItem>
              <FormLabel htmlFor="signup-name">الاسم</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="name"
                  id="signup-name"
                  onChange={(event) => {
                    field.onChange(event)
                    form.clearErrors("root")
                  }}
                  placeholder="أدخل اسمك"
                  type="text"
                />
              </FormControl>
              <FormMessage id="name" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({
            field,
          }: {
            field: ControllerRenderProps<SignupFormValues, "email">
          }) => (
            <FormItem>
              <FormLabel htmlFor="signup-email">البريد الإلكتروني</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="email"
                  dir="ltr"
                  id="signup-email"
                  onChange={(event) => {
                    field.onChange(event)
                    form.clearErrors("root")
                  }}
                  placeholder="name@example.com"
                  type="email"
                />
              </FormControl>
              <FormMessage id="email" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({
            field,
          }: {
            field: ControllerRenderProps<SignupFormValues, "password">
          }) => (
            <FormItem>
              <FormLabel htmlFor="signup-password">كلمة المرور</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="new-password"
                  dir="ltr"
                  id="signup-password"
                  onChange={(event) => {
                    field.onChange(event)
                    form.clearErrors("root")
                  }}
                  placeholder="ثمانية أحرف على الأقل"
                  type="password"
                />
              </FormControl>
              <FormMessage id="password" />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({
            field,
          }: {
            field: ControllerRenderProps<SignupFormValues, "confirmPassword">
          }) => (
            <FormItem>
              <FormLabel htmlFor="signup-confirm-password">
                تأكيد كلمة المرور
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="new-password"
                  dir="ltr"
                  id="signup-confirm-password"
                  onChange={(event) => {
                    field.onChange(event)
                    form.clearErrors("root")
                  }}
                  placeholder="أعد إدخال كلمة المرور"
                  type="password"
                />
              </FormControl>
              <FormMessage id="confirmPassword" />
            </FormItem>
          )}
        />
        {form.formState.errors.root?.message && (
          <p className="text-sm text-destructive">
            {form.formState.errors.root.message}
          </p>
        )}
        <Button
          className="w-full"
          disabled={form.formState.isSubmitting}
          type="submit"
        >
          {form.formState.isSubmitting && (
            <Loader2 aria-hidden="true" className="animate-spin" />
          )}
          إنشاء حساب
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          لديك حساب بالفعل؟{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/login"
          >
            سجّل الدخول
          </Link>
        </p>
      </form>
    </Form>
  )
}
