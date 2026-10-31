import Link from "next/link"
import { ShoppingCart } from "lucide-react"

import { Button } from "@workspace/ui/components/button"

export function CartEmpty() {
  return (
    <div className="flex flex-col items-center gap-4 py-16 text-center">
      <ShoppingCart aria-hidden="true" className="size-12 text-muted-foreground" />
      <h1 className="text-2xl font-bold">سلتك فارغة</h1>
      <Button render={<Link href="/books" />}>تصفح الكتب</Button>
    </div>
  )
}
