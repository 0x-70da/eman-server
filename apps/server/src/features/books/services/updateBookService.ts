import { updateBookQuery } from "../queries/updateBook.query.js";
import type { UpdateBookRequestData } from "@workspace/types";

export const updateBookService = async (
  bookId: string,
  data: UpdateBookRequestData,
) => {
  return updateBookQuery(bookId, data);
};
