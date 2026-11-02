import type { Request, Response } from "express";
import { cancelOrderService } from "../services/cancelOrder.service.js";
import type { Session } from "@/types/auth.types.js";
import { success } from "@/lib/response.js";
import type { Order } from "@workspace/types";
import { z } from "zod";

const paramsSchema = z.object({ id: z.guid().trim() });

export const cancelOrderController = async (
  req: Request,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const { id } = paramsSchema.parse(req.params);
  const order = await cancelOrderService(user.id, id);
  return success<Order>(res, "تم إلغاء الطلب بنجاح", order);
};
