import { db } from "@/db/index.js";
import { books, categories } from "@/db/schema.js";
import { AppError } from "@/lib/errors";
import { nullToUndefined } from "@/lib/nullToUndefined";
import { eq, getColumns } from "drizzle-orm";

export const getBookDetailsQuery = async (bookId: string) => {
  const rows = await db
    .select({ ...getColumns(books), category: categories.name })
    .from(books)
    .where(eq(books.id, bookId))
    .innerJoin(categories, eq(books.categoryId, categories.id));

  if (!rows[0]) {
    throw new AppError("الكتاب غير موجود", 404);
  }

  return nullToUndefined(rows[0]);
};
