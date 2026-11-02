import type { Request, Response } from "express";
import { z } from "zod";
import { getBookDetailsService } from "../services/getBookDetails.service.js";
import { error, success } from "@/lib/response.js";
import type { Item } from "@workspace/types";

const paramsSchema = z.guid("Invalid book ID").trim();

export const getBookDetailsController = async (req: Request, res: Response) => {
  const { bookId } = req.params;
  const parsedParams = paramsSchema.parse(bookId);
  const book = await getBookDetailsService(parsedParams);
  if (!book) {
    return error(res, "الكتاب غير موجود", null, 404);
  }
  return success<Item>(res, undefined, book, 200);
};
