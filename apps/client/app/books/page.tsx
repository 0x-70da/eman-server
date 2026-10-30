import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import type {
  Category,
  GetBooksResponseData,
} from "@workspace/types"

import BookCard from "@/components/BookCard"
import Filters from "@/components/Filters"
import Pagination from "@/components/Pagination"
import SearchInput from "@/components/SearchInput"
import { get } from "@/lib/api"

const BOOKS_LIMIT = 12

type BooksPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

function getSingleParam(
  value: string | string[] | undefined,
): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

function parsePage(value: string | string[] | undefined) {
  const parsed = Number.parseInt(getSingleParam(value) ?? "", 10)
  return Number.isInteger(parsed) && parsed > 0 ? parsed : 1
}

function buildBooksQuery({
  q,
  categoryId,
  page,
}: {
  q?: string
  categoryId?: string
  page: number
}) {
  const params = new URLSearchParams()
  if (q) params.set("q", q)
  if (categoryId) params.set("categoryId", categoryId)
  params.set("page", String(page))
  params.set("limit", String(BOOKS_LIMIT))
  return `/books?${params.toString()}`
}

export async function generateMetadata({
  searchParams,
}: BooksPageProps): Promise<Metadata> {
  const params = await searchParams
  const q = getSingleParam(params.q)?.trim()

  return {
    title: q ? `نتائج البحث عن «${q}»` : "كل الكتب",
    robots: { index: false },
  }
}

export const instant = false

export default async function BooksPage({ searchParams }: BooksPageProps) {
  const params = await searchParams
  const qValue = getSingleParam(params.q)?.trim()
  const q = qValue || undefined
  const categoryIdValue = getSingleParam(params.categoryId)?.trim()
  const categoryId = categoryIdValue || undefined
  const page = parsePage(params.page)

  const [booksResponse, categoriesResponse] = await Promise.all([
    get<GetBooksResponseData>(buildBooksQuery({ q, categoryId, page })),
    get<Category[]>("/categories"),
  ])

  if (!booksResponse.success || !booksResponse.data) {
    throw new Error(booksResponse.message ?? "تعذر تحميل الكتب")
  }

  if (!categoriesResponse.success || !categoriesResponse.data) {
    throw new Error(categoriesResponse.message ?? "تعذر تحميل الفئات")
  }

  const { items: books, meta } = booksResponse.data

  if (page > meta.totalPages && meta.totalPages > 0) {
    notFound()
  }

  return (
    <main className="container mx-auto flex w-full flex-1 flex-col gap-8 px-4 py-8 sm:px-6 sm:py-12">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          ابحث عن كتابك القادم
        </h1>
        <SearchInput defaultQuery={q} categoryId={categoryId} />
      </section>

      <Filters
        q={q}
        categoryId={categoryId}
        categories={categoriesResponse.data}
      />

      <section aria-labelledby="results-heading" className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="text-2xl font-bold" id="results-heading">
            {q ? `نتائج البحث عن «${q}»` : "كل الكتب"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {new Intl.NumberFormat("ar-EG").format(meta.total)} كتاب
          </p>
        </div>

        {books.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {books.map((book) => (
              <BookCard book={book} key={book.id} />
            ))}
          </div>
        ) : (
          <div className="space-y-4 rounded-lg border border-dashed p-8 text-center">
            <p className="text-muted-foreground">لا توجد نتائج مطابقة لبحثك</p>
            <Link
              className="text-sm font-medium text-primary underline-offset-4 hover:underline"
              href="/books"
            >
              عرض كل الكتب
            </Link>
          </div>
        )}
      </section>

      <Pagination
        q={q}
        categoryId={categoryId}
        page={meta.page}
        totalPages={meta.totalPages}
      />
    </main>
  )
}
