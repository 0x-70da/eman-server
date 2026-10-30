import Link from "next/link"
import { Check, ChevronDown } from "lucide-react"

import type { Category } from "@workspace/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@workspace/ui/components/dropdown-menu"
import { badgeVariants } from "@workspace/ui/components/badge"

import { buildBooksUrl } from "@/lib/books-url"
import { cn } from "@/lib/utils"

type CategoryFilterProps = {
  q?: string
  categoryId?: string
  categories: Category[]
}

export default function CategoryFilter({
  q,
  categoryId,
  categories,
}: CategoryFilterProps) {
  const selectedCategory = categories.find(
    (category) => category.id === categoryId,
  )
  const current = { q, categoryId }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="اختيار الفئة"
        className={cn(
          badgeVariants({
            variant: selectedCategory ? "default" : "outline",
          }),
          "gap-2",
        )}
      >
        {selectedCategory?.name ?? "الفئة"}
        <ChevronDown aria-hidden="true" className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="max-h-80 overflow-y-auto">
        <DropdownMenuItem>
          <Link
            aria-current={!selectedCategory ? "page" : undefined}
            className="flex w-full items-center justify-between gap-4"
            href={buildBooksUrl(current, { categoryId: undefined })}
          >
            كل الفئات
            {!selectedCategory && <Check aria-hidden="true" className="size-4" />}
          </Link>
        </DropdownMenuItem>
        {categories.map((category) => {
          const isSelected = category.id === categoryId

          return (
            <DropdownMenuItem key={category.id}>
              <Link
                aria-current={isSelected ? "page" : undefined}
                className="flex w-full items-center justify-between gap-4"
                href={buildBooksUrl(current, { categoryId: category.id })}
              >
                {category.name}
                {isSelected && (
                  <Check aria-hidden="true" className="size-4" />
                )}
              </Link>
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
