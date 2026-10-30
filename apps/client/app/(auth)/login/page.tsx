import { Card } from "@workspace/ui/components/card"

import LoginForm from "@/components/auth/LoginForm"

export default function LoginPage() {
  return (
    <Card className="w-full max-w-md p-6 sm:p-8">
      <div className="mb-6 space-y-2 text-center">
        <h1 className="text-2xl font-bold">تسجيل الدخول</h1>
        <p className="text-sm text-muted-foreground">
          سجّل الدخول للمتابعة إلى حسابك.
        </p>
      </div>
      <LoginForm />
    </Card>
  )
}
