import { cache } from "react"

import type { Category } from "@workspace/types"

import { get } from "./api"

export const getCategories = cache(async () => {
  const response = await get<Category[]>("/categories")
  return response.success && response.data ? response.data : []
})
