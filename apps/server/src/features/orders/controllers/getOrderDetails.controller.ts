import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { getOrderDetailsService } from "../services/getOrderDetails.service.js";
import type { Session } from "@/types/auth.types.js";
import { success } from "@/lib/response.js";
import type { GetOrderDetailsResponseData } from "@workspace/types";

const paramsSchema = z.object({ id: z.guid().trim() });

export const getOrderDetailsController = async (
  req: Request,
  res: Response<{}, { session: Session }>,
) => {
  const { id } = paramsSchema.parse(req.params);
  const { user } = res.locals.session;
  const results = await getOrderDetailsService(user.id, id);
  return success<GetOrderDetailsResponseData>(res, undefined, results);
};
