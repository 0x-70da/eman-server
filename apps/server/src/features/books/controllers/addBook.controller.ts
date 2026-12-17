import type { Request, Response } from "express";
import { addBookService } from "../services/addBookService.js";
import { success } from "@/lib/response.js";
import type { AddBookRequestData } from "@workspace/types";
import { z } from "zod";
import { AppError } from "@/lib/errors.js";

const addBookSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  description: z.string().trim().optional(),
  price: z.number().positive("Price must be greater than 0"),
  quantity: z.number().int().positive("Quantity must be greater than 0"),
  categoryId: z.string().trim().min(1, "Category ID is required"),
  image: z.string().trim().optional(),
  author: z.string().trim().optional(),
});

export const addBookController = async (
  req: Request<{}, {}, AddBookRequestData>,
  res: Response,
) => {
  const data = req.body;
  const validatedInputs = addBookSchema.safeParse(data);
  if (!validatedInputs.success) {
    console.log(validatedInputs.error.issues);
    throw new AppError(
      validatedInputs.error.issues[0]?.message || "بيانات غير صالحة",
      400,
    );
  }
  const book = await addBookService(validatedInputs.data);
  return success(res, "تم إضافة الكتاب بنجاح", book, 201);
};
