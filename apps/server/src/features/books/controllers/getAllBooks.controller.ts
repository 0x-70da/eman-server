import { success } from "@/lib/response.js";
import { Request, Response } from "express";
import { getAllBooksService } from "../services/getAllBooksService.js";

export const getAllBooksController = async (
  req: Request<{}, {}, {}, { q?: string; categoryId?: string }>,
  res: Response,
) => {
  const books = await getAllBooksService({
    q: req.query.q,
    categoryId: req.query.categoryId,
  });
  return success(res, undefined, books, 200);
};
