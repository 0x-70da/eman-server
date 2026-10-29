import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { and, eq, like } from "drizzle-orm";

export const getSearchedBooksByCategoryQuery = async (
  q: string,
  categoryId: string,
) => {
  const searchedBooks = await db
    .select()
    .from(books)
    .where(and(eq(books.categoryId, categoryId), like(books.title, q)));
  return searchedBooks;
};
