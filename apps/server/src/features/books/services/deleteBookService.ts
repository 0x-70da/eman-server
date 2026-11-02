import { deleteBookQuery } from "../queries/deleteBook.query.js";

export const deleteBookService = async (bookId: string) => {
  await deleteBookQuery(bookId);
};
