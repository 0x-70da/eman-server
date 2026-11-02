import type { Request, Response } from "express";
import { getAllOrdersService } from "../services/getAllOrders.service.js";
import { success } from "@/lib/response.js";
import type { Session } from "@/types/auth.types.js";
import type { Order } from "@workspace/types";

export const getAllOrdersController = async (
  _req: Request,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const orders = await getAllOrdersService(user.id);
  return success<Order[]>(res, undefined, orders, 200);
};
