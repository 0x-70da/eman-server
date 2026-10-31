import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { AppError } from "@/lib/errors.js";
import { eq } from "drizzle-orm";
import { UpdateBookSchema } from "../schema/updateBook.schema.js";

export const updateBookQuery = async (
  bookId: string,
  bookData: UpdateBookSchema,
) => {
  const [updatedBook] = await db
    .update(books)
    .set({
      categoryId: bookData.categoryId,
      title: bookData.title,
      description: bookData.description,
      price: bookData.price,
      author: bookData.author,
      stock: bookData.quantity,
    })
    .where(eq(books.id, bookId))
    .returning({ id: books.id });

  if (!updatedBook) {
    throw new AppError("الكتاب غير موجود", 404);
  }
};
