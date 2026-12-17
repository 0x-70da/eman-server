import type { Request, Response } from "express";
import { success } from "@/lib/response.js";
import { updateBookService } from "../services/updateBookService.js";
import { z } from "zod";
import { AppError } from "@/lib/errors.js";

const updateBookSchema = z.object({
  title: z.string().trim().min(1, "Title is required").optional(),
  description: z.string().trim().optional(),
  price: z.number().positive("Price must be greater than 0").optional(),
  quantity: z
    .number()
    .int()
    .positive("Quantity must be greater than 0")
    .optional(),
  author: z.string().trim().min(1, "Author name is required").optional(),
  image: z.url("Image must be a valid URL").trim().optional(),
  categoryId: z.string().trim().min(1, "Category ID is required").optional(),
});

const updateBookIdSchema = z.string().trim().min(1, "Book ID is required");

export const updateBookController = async (req: Request, res: Response) => {
  const data = req.body;
  const { bookId } = req.params;

  const validatedData = updateBookSchema.safeParse(data);

  const validatedBookId = updateBookIdSchema.safeParse(bookId);
  if (!validatedBookId.success) {
    throw new AppError("Invalid book ID", 400);
  }

  if (!validatedData.success) {
    throw new AppError("Invalid data", 400);
  }

  const book = await updateBookService(validatedBookId.data, validatedData.data);
  return success(res, "تم تحديث الكتاب بنجاح", book, 200);
};
