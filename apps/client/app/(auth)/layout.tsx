import type { ReactNode } from "react"

export const instant = false

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6">
      {children}
    </div>
  )
}
