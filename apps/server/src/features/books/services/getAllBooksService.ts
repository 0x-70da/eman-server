import { AppError } from "@/lib/errors.js";
import { getAllBooksQuery } from "../queries/getAllBooks.query.js";
import { getBooksByCategoryQuery } from "../queries/getBooksByCategory.query.js";
import { Book } from "../books.types.js";
import { getSearchedBooksByCategoryQuery } from "../queries/getSearchedBooksByCategory.query.js";
import { getSearchedBooksQuery } from "../queries/getSearchedBooks.query.js";

export const getAllBooksService = async ({
  q,
  categoryId,
}: {
  q?: string;
  categoryId?: string;
}) => {
  let books: Book[] = [];

  if (q && categoryId) {
    books = await getSearchedBooksByCategoryQuery(q, categoryId);
  } else if (categoryId) {
    books = await getBooksByCategoryQuery(categoryId);
  } else if (q) {
    books = await getSearchedBooksQuery(q);
  } else {
    books = await getAllBooksQuery();
  }

  if (!books) {
    throw new AppError("Failed to fetch books", 500);
  }
  return books;
};
