import { Request, Response } from "express";
import { createOrderService } from "../services/createOrder.service.js";
import { Session } from "@/types/auth.types.js";
import { OrderInput } from "../orders.types.js";
import { success } from "@/lib/response.js";

export const createOrderController = async (
  req: Request<{}, {}, OrderInput>,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const orderData = req.body;
  const { checkoutUrl, order } = await createOrderService(user.id, orderData);
  return success(
    res,
    "Order Created Successfully",
    { checkoutUrl, order },
    200,
  );
};
