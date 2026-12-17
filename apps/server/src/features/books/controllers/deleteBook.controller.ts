import type { Request, Response } from "express";
import { deleteBookService } from "../services/deleteBookService.js";
import { success } from "@/lib/response.js";
import { z } from "zod";
import { AppError } from "@/lib/errors.js";

const deleteBookSchema = z.guid().nonempty("Book ID is required");

export const deleteBookController = async (req: Request, res: Response) => {
  const { bookId } = req.params;
  const validatedBookId = deleteBookSchema.safeParse(bookId);

  if (!validatedBookId.success) {
    throw new AppError("Invalid book ID", 400);
  }

  await deleteBookService(validatedBookId.data);
  return success(res, "تم حذف الكتاب بنجاح", undefined, 200);
};
