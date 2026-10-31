"use client"

import { useEffect, useMemo, useState } from "react"

import type { Item } from "@workspace/types"

import { get } from "@/lib/api"

type CartBooksResult = {
  books: Item[]
  unavailableIds: Set<string>
  isLoading: boolean
  error: string | null
  retry: () => void
}

export function useCartBooks(bookIds: string[]): CartBooksResult {
  const idsKey = useMemo(
    () => [...new Set(bookIds)].sort().join(","),
    [bookIds],
  )
  const ids = useMemo(() => (idsKey ? idsKey.split(",") : []), [idsKey])
  const [books, setBooks] = useState<Item[]>([])
  const [unavailableIds, setUnavailableIds] = useState<Set<string>>(new Set())
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [retryToken, setRetryToken] = useState(0)

  useEffect(() => {
    let cancelled = false

    if (ids.length === 0) {
      setBooks([])
      setUnavailableIds(new Set())
      setError(null)
      setIsLoading(false)
      return () => {
        cancelled = true
      }
    }

    setIsLoading(true)
    setError(null)

    Promise.all(
      ids.map(async (bookId) => {
        const response = await get<Item>(`/books/${encodeURIComponent(bookId)}`)
        if (response.status === 404) return { bookId, book: null }
        if (!response.ok || !response.data) {
          throw new Error(response.message ?? "تعذر تحميل كتب السلة")
        }
        return { bookId, book: response.data }
      }),
    )
      .then((results) => {
        if (cancelled) return
        setBooks(
          results.flatMap((result) => (result.book ? [result.book] : [])),
        )
        setUnavailableIds(
          new Set(
            results
              .filter((result) => !result.book)
              .map((result) => result.bookId),
          ),
        )
        setIsLoading(false)
      })
      .catch(() => {
        if (cancelled) return
        setError("تعذر تحميل كتب السلة. حاول مرة أخرى.")
        setIsLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [ids, retryToken])

  return {
    books,
    unavailableIds,
    isLoading,
    error,
    retry: () => setRetryToken((token) => token + 1),
  }
}
