import { addBookQuery } from "../queries/addBook.query.js";
import type { AddBookRequestData } from "@workspace/types";

export const addBookService = async (data: AddBookRequestData) => {
  await addBookQuery(data);
};
