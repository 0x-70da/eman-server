import { Request, Response } from "express";
import { deleteBookService } from "../services/deleteBookService.js";
import { success } from "@/lib/response.js";

export const deleteBookController = async (
  req: Request<{ bookId: string }, {}, {}>,
  res: Response,
) => {
  const { bookId } = req.params;

  await deleteBookService(bookId);
  return success(res, "تم حذف الكتاب بنجاح", undefined, 204);
};
