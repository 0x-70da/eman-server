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
  loginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth"

import { getAuthErrorMessage } from "./AuthError"

function getSafeCallbackUrl(value: string | null) {
  return value?.startsWith("/") && !value.startsWith("//") ? value : "/"
}

export default function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { data: session, isPending: isSessionPending } = authClient.useSession()
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onSubmit",
    reValidateMode: "onChange",
  })

  useEffect(() => {
    if (!isSessionPending && session?.user) router.replace("/")
  }, [isSessionPending, router, session])

  async function onSubmit(values: LoginFormValues) {
    form.clearErrors("root")
    const result = await authClient.signIn.email(values)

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
          name="email"
          render={({
            field,
          }: {
            field: ControllerRenderProps<LoginFormValues, "email">
          }) => (
            <FormItem>
              <FormLabel htmlFor="login-email">البريد الإلكتروني</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="email"
                  dir="ltr"
                  id="login-email"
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
            field: ControllerRenderProps<LoginFormValues, "password">
          }) => (
            <FormItem>
              <FormLabel htmlFor="login-password">كلمة المرور</FormLabel>
              <FormControl>
                <Input
                  {...field}
                  autoComplete="current-password"
                  dir="ltr"
                  id="login-password"
                  onChange={(event) => {
                    field.onChange(event)
                    form.clearErrors("root")
                  }}
                  placeholder="أدخل كلمة المرور"
                  type="password"
                />
              </FormControl>
              <FormMessage id="password" />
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
          تسجيل الدخول
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          ليس لديك حساب؟{" "}
          <Link
            className="text-primary underline-offset-4 hover:underline"
            href="/signup"
          >
            أنشئ حسابًا
          </Link>
        </p>
      </form>
    </Form>
  )
}
