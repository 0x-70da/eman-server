import { Request, Response } from "express";
import { success } from "@/lib/response.js";
import { updateBookData } from "../books.types.js";
import { updateBookSchema } from "../schema/updateBook.schema.js";
import { updateBookService } from "../services/updateBookService.js";

export const updateBookController = async (
  req: Request<{ bookId: string }, {}, updateBookData>,
  res: Response,
) => {
  const data = req.body;
  const { bookId } = req.params;
  await updateBookService(bookId, data);
  return success(res, "Book updated successfully", undefined, 204);
};
