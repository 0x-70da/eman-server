import { Book } from "@workspace/types";

export type AddBookData = Omit<
  Book,
  "id" | "slug" | "createdAt" | "updatedAt" | "slug" | "stock"
> & { quantity: number };

export type updateBookData = AddBookData;
