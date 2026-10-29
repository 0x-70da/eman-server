import { Request, Response } from "express";
import { addBookService } from "../services/addBookService.js";
import { success } from "@/lib/response.js";
import { AddBookData } from "../books.types.js";

export const addBookController = async (
  req: Request<{}, {}, AddBookData>,
  res: Response,
) => {
  const data = req.body;
  await addBookService(data);
  return success(res, "Book added successfully", undefined, 201);
};
