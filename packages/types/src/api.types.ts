import { Book } from "./book.types.js";

export type GetBooksResponseData = {
  items: Book[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};
