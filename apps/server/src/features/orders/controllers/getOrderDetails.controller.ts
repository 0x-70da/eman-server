import type { NextFunction, Request, Response } from "express";
import { z } from "zod";
import { getOrderDetailsService } from "../services/getOrderDetails.service.js";
import { Session } from "@/types/auth.types.js";

const paramsSchema = z.object({ id: z.guid().trim() });

export const getOrderDetailsController = async (
  req: Request,
  res: Response<{}, { session: Session }>,
) => {
  const { id } = paramsSchema.parse(req.params);
  const { user } = res.locals.session;
  const order = await getOrderDetailsService(user.id, id);
  res.json({ success: true, data: order });
};
