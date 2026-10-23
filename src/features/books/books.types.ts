import { books } from "@/db/schema.js";

export type Book = typeof books.$inferSelect;

export type AddBookData = Omit<
  Book,
  "id" | "slug" | "createdAt" | "updatedAt" | "slug" | "stock"
> & { quantity: number };

export type updateBookData = AddBookData;
