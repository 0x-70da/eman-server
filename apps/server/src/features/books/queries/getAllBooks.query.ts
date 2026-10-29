import { db } from "@/db/index.js";

export const getAllBooksQuery = async () => {
  return await db.query.books.findMany();
};
