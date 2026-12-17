import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import type { AddBookRequestData } from "@workspace/types";

export const addBookQuery = async (data: AddBookRequestData) => {
  const [book] = await db
    .insert(books)
    .values({
      title: data.title,
      author: data.author,
      price: data.price,
      categoryId: data.categoryId,
      stock: data.quantity,
      description: data.description,
      image: data.image,
    })
    .returning();
  return book;
};
