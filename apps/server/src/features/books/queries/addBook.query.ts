import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { AddBookSchema } from "../schema/addBook.schema.js";
import { generateSlug } from "../utils/generateSlug.js";
import { and, eq } from "drizzle-orm";

export const addBookQuery = async (data: AddBookSchema) => {
  const [bookExists] = await db
    .select()
    .from(books)
    .where(
      and(
        eq(books.categoryId, data.categoryId),
        eq(books.slug, generateSlug(data.title)),
      ),
    )
    .limit(1);
  if (bookExists) {
    await db
      .update(books)
      .set({ stock: bookExists.stock + data.quantity })
      .where(eq(books.id, bookExists.id));
  } else {
    await db.insert(books).values({
      title: data.title,
      author: data.author,
      slug: generateSlug(data.title),
      price: data.price,
      categoryId: data.categoryId,
      stock: data.quantity,
      description: data.description,
    });
  }
};
