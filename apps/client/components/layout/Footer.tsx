import Link from "next/link"
import { cacheLife } from "next/cache"

import { navItems } from "@/config/nav-items"

import SiteLogo from "./SiteLogo"

async function getCurrentYear() {
  "use cache"

  cacheLife("max")
  return new Intl.NumberFormat("ar-EG", {
    useGrouping: false,
  }).format(new Date().getFullYear())
}

export default async function Footer() {
  const year = await getCurrentYear()

  return (
    <footer className="border-t border-border bg-muted">
      <div className="container mx-auto grid gap-8 px-4 py-8 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <SiteLogo />
          <p className="text-sm text-muted-foreground">
            وجهتك لاكتشاف الكتب التي تلهمك.
          </p>
        </div>
        <nav aria-label="روابط سريعة" className="flex flex-col gap-2">
          <h2 className="font-semibold">روابط سريعة</h2>
          <Link
            className="text-sm text-muted-foreground hover:text-foreground"
            href="/books"
          >
            كل الكتب
          </Link>
          {navItems.map((item) => (
            <Link
              className="text-sm text-muted-foreground hover:text-foreground"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <p className="self-end text-sm text-muted-foreground">
          © {year} مكتبة الكتب. جميع الحقوق محفوظة.
        </p>
      </div>
    </footer>
  )
}
