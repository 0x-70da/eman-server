import { success } from "@/lib/response.js";
import type { Request, Response } from "express";
import { getAllBooksService } from "../services/getAllBooksService.js";
import { z } from "zod";
import type { GetBooksResponseData } from "@workspace/types";

const querySchema = z.object({
  q: z.string().trim().optional(),
  categoryId: z.guid().trim().optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});

export const getAllBooksController = async (req: Request, res: Response) => {
  const query = querySchema.parse(req.query);
  const result = await getAllBooksService(query);
  return success<GetBooksResponseData>(res, undefined, result, 200);
};
