import type { Request, Response } from "express";
import { getCategoriesService } from "../services/getCategories.service.js";
import { success } from "@/lib/response.js";
import type { Category } from "@workspace/types";

export const getCategoriesController = async (_req: Request, res: Response) => {
  const categories = await getCategoriesService();
  return success<Category[]>(res, undefined, categories, 200);
};
