import { Request, Response } from "express";
import { cancelOrderService } from "../services/cancelOrder.service.js";
import { Session } from "@/types/auth.types.js";
import { success } from "@/lib/response.js";
import { Order } from "@workspace/types";

export const cancelOrderController = async (
  req: Request<{ id: string }, {}, {}, {}>,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const order = await cancelOrderService(user.id, req.params.id);
  return success<Order>(res, "تم إلغاء الطلب بنجاح", order);
};
