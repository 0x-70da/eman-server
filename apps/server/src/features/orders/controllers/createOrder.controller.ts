import { Request, Response } from "express";
import { createOrderService } from "../services/createOrder.service.js";
import { Session } from "@/types/auth.types.js";
import { success } from "@/lib/response.js";
import {
  CreateOrderRequestData,
  CreateOrderResponseData,
} from "@workspace/types";

export const createOrderController = async (
  req: Request<{}, {}, CreateOrderRequestData>,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const orderData = req.body;
  const { checkoutUrl, order } = await createOrderService(user.id, orderData);
  return success<CreateOrderResponseData>(
    res,
    "تم إنشاء الطلب بنجاح",
    { checkoutUrl, order },
    200,
  );
};
