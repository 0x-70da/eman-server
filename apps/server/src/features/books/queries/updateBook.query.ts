import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { AppError } from "@/lib/errors.js";
import { eq } from "drizzle-orm";
import type { UpdateBookRequestData } from "@workspace/types";

export const updateBookQuery = async (
  bookId: string,
  bookData: UpdateBookRequestData,
) => {
  const [updatedBook] = await db
    .update(books)
    .set({
      categoryId: bookData.categoryId,
      title: bookData.title,
      description: bookData.description,
      price: bookData.price,
      author: bookData.author,
      image: bookData.image,
      stock: bookData.quantity,
      updatedAt: new Date(),
    })
    .where(eq(books.id, bookId))
    .returning();

  if (!updatedBook) {
    throw new AppError("الكتاب غير موجود", 404);
  }
  return updatedBook;
};
