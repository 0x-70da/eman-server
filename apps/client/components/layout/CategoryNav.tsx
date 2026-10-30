import Link from "next/link"
import { Check, ChevronDown } from "lucide-react"

import type { Category } from "@workspace/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"

import { buildBooksUrl } from "@/lib/books-url"

export default function CategoryNav({
  categories,
}: {
  categories: Category[]
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="inline-flex items-center gap-1 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted">
        الفئات
        <ChevronDown aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="max-h-80 overflow-y-auto">
        {categories.length > 0 ? (
          categories.map((category) => (
            <DropdownMenuItem key={category.id}>
              <Link
                className="flex w-full items-center gap-2"
                href={buildBooksUrl({}, { categoryId: category.id })}
              >
                <Check aria-hidden="true" className="size-4 opacity-0" />
                {category.name}
              </Link>
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem disabled>لا توجد فئات متاحة</DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
