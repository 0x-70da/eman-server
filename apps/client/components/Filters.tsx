import Link from "next/link"

import type { Category } from "@workspace/types"
import { Button } from "@workspace/ui/components/button"

import CategoryFilter from "./CategoryFilter"
import { buildBooksUrl } from "@/lib/books-url"

type FiltersProps = {
  q?: string
  categoryId?: string
  categories: Category[]
}

export default function Filters({
  q,
  categoryId,
  categories,
}: FiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <CategoryFilter q={q} categoryId={categoryId} categories={categories} />
      {categoryId && (
        <Button
          render={
            <Link
              href={buildBooksUrl({ q, categoryId }, { categoryId: undefined })}
            />
          }
          size="sm"
          variant="ghost"
        >
          مسح الفلاتر
        </Button>
      )}
    </div>
  )
}
