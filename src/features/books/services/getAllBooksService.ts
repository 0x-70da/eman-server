import { AppError } from "@/lib/errors.js";
import { getAllBooksQuery } from "../queries/getAllBooks.query.js";

export const getAllBooksService = async () => {
  const books = await getAllBooksQuery();
  if (books.length === 0) {
    throw new AppError("No books found", 404);
  }
  if (!books) {
    throw new AppError("Failed to fetch books", 400);
  }
  return books;
};
