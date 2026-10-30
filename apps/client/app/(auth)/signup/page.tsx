import { Card } from "@workspace/ui/components/card"

import SignupForm from "@/components/auth/SignupForm"

export default function SignupPage() {
  return (
    <Card className="w-full max-w-md p-6 sm:p-8">
      <div className="mb-6 space-y-2 text-center">
        <h1 className="text-2xl font-bold">إنشاء حساب</h1>
        <p className="text-sm text-muted-foreground">
          أنشئ حسابًا وابدأ رحلتك مع الكتب.
        </p>
      </div>
      <SignupForm />
    </Card>
  )
}
