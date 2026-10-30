import type { Metadata } from "next"
import Image from "next/image"
import { notFound } from "next/navigation"
import { cache } from "react"

import type { Item } from "@workspace/types"
import { Badge } from "@workspace/ui/components/badge"
import { Separator } from "@workspace/ui/components/separator"

import AddToCartControls from "@/components/AddToCartControls"
import { get } from "@/lib/api"
import { formatPrice } from "@/lib/format-price.util"

type BookDetailsPageProps = {
  params: Promise<{ bookId: string }>
}

const getBook = cache(async (bookId: string) => {
  return get<Item>(`/books/${encodeURIComponent(bookId)}`)
})

export async function generateMetadata({
  params,
}: BookDetailsPageProps): Promise<Metadata> {
  const { bookId } = await params
  const response = await getBook(bookId)

  if (!response.success || !response.data) {
    return {
      title: "الكتاب غير موجود",
      description: "تعذر العثور على الكتاب المطلوب.",
    }
  }

  return {
    title: response.data.title,
    description: response.data.description || "تفاصيل الكتاب ومعلوماته.",
  }
}

export const instant = false

export default async function BookDetailsPage({
  params,
}: BookDetailsPageProps) {
  const { bookId } = await params
  const response = await getBook(bookId)

  if (response.status === 404) {
    notFound()
  }

  if (!response.success || !response.data) {
    throw new Error(response.message ?? "تعذر تحميل الكتاب")
  }

  const book = response.data
  const isOutOfStock = book.stock === 0

  return (
    <main className="container mx-auto w-full flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <article className="mx-auto flex max-w-5xl flex-col gap-8 md:flex-row md:gap-12">
        <div className="relative order-first aspect-3/4 w-full overflow-hidden rounded-xl border border-border bg-muted md:order-last md:w-2/5">
          {book.image ? (
            <Image
              alt={`غلاف كتاب ${book.title}`}
              className="object-cover"
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              src={book.image}
            />
          ) : (
            <div className="flex size-full items-center justify-center p-6 text-center text-muted-foreground">
              لا توجد صورة للكتاب
            </div>
          )}
        </div>

        <div className="flex flex-1 flex-col gap-5 md:justify-center">
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              {book.title}
            </h1>
            <Badge variant="secondary">{book.category}</Badge>
          </div>

          <p className="text-lg text-muted-foreground">
            {book.author ?? "مؤلف غير معروف"}
          </p>

          <p className="whitespace-pre-line leading-8 text-muted-foreground">
            {book.description || "لا يوجد وصف متاح لهذا الكتاب."}
          </p>

          <p className="text-2xl font-bold">{formatPrice(book.price)}</p>

          <Badge
            className="self-start"
            variant={isOutOfStock ? "destructive" : "default"}
          >
            {isOutOfStock ? "نفدت الكمية" : "متوفر"}
          </Badge>

          <Separator />

          <AddToCartControls
            bookId={book.id}
            className="w-full flex-wrap sm:flex-nowrap"
            stock={book.stock}
          />
        </div>
      </article>
    </main>
  )
}
