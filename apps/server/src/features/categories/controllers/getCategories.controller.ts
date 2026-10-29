import { Request, Response } from "express";
import { getCategoriesService } from "../services/getCategories.service.js";
import { success } from "@/lib/response.js";

export const getCategoriesController = async (req: Request, res: Response) => {
  const categories = await getCategoriesService();
  return success(res, undefined, categories, 200);
};
