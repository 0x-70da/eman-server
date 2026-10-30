import { db } from "@/db/index.js";
import { books, categories } from "@/db/schema.js";
import { eq, getColumns } from "drizzle-orm";

export const getBookDetailsQuery = async (bookId: string) => {
  const rows = await db
    .select({ ...getColumns(books), category: categories.name })
    .from(books)
    .where(eq(books.id, bookId))
    .innerJoin(categories, eq(books.categoryId, categories.id));
  return rows[0] || null;
};
