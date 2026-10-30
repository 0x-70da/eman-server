import { Book } from "./book.types.js";

export type Item = Book & {
  category: string;
};

export type GetBooksResponseData = {
  items: Item[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type Category = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
};
