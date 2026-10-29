import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { like } from "drizzle-orm";

export const getSearchedBooksQuery = async (q: string) => {
  const searchedBooks = await db
    .select()
    .from(books)
    .where(like(books.title, q));
  return searchedBooks;
};
