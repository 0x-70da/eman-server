import type { Request, Response } from "express";
import { success } from "@/lib/response.js";
import { updateBookService } from "../services/updateBookService.js";
import { z } from "zod";
import { AppError } from "@/lib/errors.js";

// PUT = full replacement: every main field is required.
const replaceBookSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().min(1, "Description is required"),
  price: z.number().positive("Price must be greater than 0"),
  quantity: z.number().int().positive("Quantity must be greater than 0"),
  author: z.string().trim().min(1, "Author name is required"),
  image: z.url("Image must be a valid URL").trim().optional(),
  categoryId: z.string().trim().min(1, "Category ID is required"),
});

const bookIdSchema = z.guid("Invalid book ID");

export const replaceBookController = async (req: Request, res: Response) => {
  const validatedBookId = bookIdSchema.safeParse(req.params.bookId);
  if (!validatedBookId.success) {
    throw new AppError("Invalid book ID", 400);
  }
  const validatedData = replaceBookSchema.safeParse(req.body);
  if (!validatedData.success) {
    throw new AppError(
      validatedData.error.issues[0]?.message || "بيانات غير صالحة",
      400,
    );
  }
  const book = await updateBookService(validatedBookId.data, validatedData.data);
  return success(res, "تم استبدال بيانات الكتاب بنجاح", book, 200);
};
