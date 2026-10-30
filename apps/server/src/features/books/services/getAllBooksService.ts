import { getBooksQuery } from "../queries/getBooks.query.js";

export const getAllBooksService = async (params: {
  q?: string;
  categoryId?: string;
  page: number;
  limit: number;
}) => {
  const { items, total } = await getBooksQuery(params);

  return {
    items,
    meta: {
      page: params.page,
      limit: params.limit,
      total,
      totalPages: Math.ceil(total / params.limit),
    },
  };
};
