import { GetBooksResponseData } from "@workspace/types"

import BookCard from "@/components/BookCard"
import SearchInput from "@/components/SearchInput"
import { get } from "@/lib/api"

const BOOKS_LIMIT = 8

export const instant = false

export default async function Home() {
  const response = await get<GetBooksResponseData>(
    `/books?limit=${BOOKS_LIMIT}`,
  )

  if (!response.success || !response.data) {
    throw new Error(response.message ?? "تعذر تحميل الكتب")
  }

  const { items: books } = response.data

  return (
    <main className="container mx-auto flex w-full flex-1 flex-col gap-12 px-4 py-8 sm:px-6 sm:py-12 lg:gap-16 lg:py-16">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 text-center">
        <div className="space-y-3">
          <p className="text-sm font-medium text-primary">مكتبتك بين يديك</p>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            اكتشف كتابك القادم
          </h1>
          <p className="text-muted-foreground sm:text-lg">
            ابحث بين مجموعة مختارة من الكتب التي تناسب شغفك بالقراءة.
          </p>
        </div>
        <SearchInput />
      </section>

      <section aria-labelledby="books-heading" className="space-y-6">
        <h2 className="text-2xl font-bold" id="books-heading">
          أحدث الكتب
        </h2>
        {books.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {books.map((book) => (
              <BookCard book={book} key={book.id} />
            ))}
          </div>
        ) : (
          <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
            لا توجد كتب متاحة حاليًا
          </p>
        )}
      </section>
    </main>
  )
}
