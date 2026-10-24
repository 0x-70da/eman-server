import { Request, Response } from "express";
import { getAllOrdersService } from "../services/getAllOrders.service.js";
import { success } from "@/lib/response.js";
import { Session } from "@/types/auth.types.js";

export const getAllOrdersController = async (
  req: Request,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const orders = await getAllOrdersService(user.id);
  return success(res, undefined, orders, 200);
};
