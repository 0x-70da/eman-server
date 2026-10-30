import { getBookDetailsQuery } from "../queries/getBookDetails.query.js";

export const getBookDetailsService = async (bookId: string) => {
  const book = await getBookDetailsQuery(bookId);
  return book;
};
