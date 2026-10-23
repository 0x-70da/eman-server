import { db } from "@/db/index.js";
import { books } from "@/db/schema.js";
import { eq } from "drizzle-orm";

export const getBooksByCategoryQuery = async (categoryId: string) => {
  return await db.select().from(books).where(eq(books.categoryId, categoryId));
};
