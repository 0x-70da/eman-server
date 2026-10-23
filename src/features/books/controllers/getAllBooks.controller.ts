import { success } from "@/lib/response.js";
import { Request, Response } from "express";
import { getAllBooksService } from "../services/getAllBooksService.js";

export const getAllBooksController = async (req: Request, res: Response) => {
  const books = await getAllBooksService();
  return success(res, undefined, books, 200);
};
