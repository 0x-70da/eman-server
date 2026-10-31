import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { eq } from "drizzle-orm";

export const deleteBookQuery = async (bookId: string) => {
  const [deletedBook] = await db
    .delete(books)
    .where(eq(books.id, bookId))
    .returning({ id: books.id });

  if (!deletedBook) {
    throw new Error("الكتاب غير موجود");
  }
};
