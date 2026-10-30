type BooksUrlParams = {
  q?: string
  categoryId?: string
  page?: number
}

type BooksUrlOverrides = Partial<BooksUrlParams>

export function buildBooksUrl(
  current: BooksUrlParams,
  overrides: BooksUrlOverrides = {},
) {
  const params = { ...current, ...overrides }
  const isSearchOrFilterChange =
    "q" in overrides || "categoryId" in overrides

  if (isSearchOrFilterChange) {
    params.page = undefined
  }

  const searchParams = new URLSearchParams()

  if (params.q) searchParams.set("q", params.q)
  if (params.categoryId) searchParams.set("categoryId", params.categoryId)
  if (params.page && params.page > 1) {
    searchParams.set("page", String(params.page))
  }

  const query = searchParams.toString()
  return query ? `/books?${query}` : "/books"
}
