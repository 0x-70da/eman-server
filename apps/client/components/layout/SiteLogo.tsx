import Link from "next/link"
import { BookOpen } from "lucide-react"

export default function SiteLogo() {
  return (
    <Link
      aria-label="العودة إلى الصفحة الرئيسية"
      className="flex items-center gap-2 font-bold"
      href="/"
    >
      <BookOpen aria-hidden="true" className="size-5 text-primary" />
      <span>مكتبة الكتب</span>
    </Link>
  )
}
