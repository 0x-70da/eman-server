import type { Request, Response } from "express";
import { createOrderService } from "../services/createOrder.service.js";
import type { Session } from "@/types/auth.types.js";
import { success } from "@/lib/response.js";
import type {
  CreateOrderRequestData,
  CreateOrderResponseData,
  PaymentProviders,
} from "@workspace/types";
import { z } from "zod";
import { AppError } from "@/lib/errors.js";

const orderSchema = z.object({
  items: z
    .array(
      z.object({
        bookId: z.guid(),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1),
  shippingAddress: z.string().trim().min(8).max(300),
  shippingCity: z.string().trim().min(2).max(100),
  shippingPhone: z.string().regex(/^01[0125]\d{8}$/),
  notes: z.string().trim().max(500).optional(),
  paymentProvider: z.enum(
    Object.values({
      other: "other",
      stripe: "stripe",
      cash_on_delivery: "cash_on_delivery",
    }) as [PaymentProviders, ...PaymentProviders[]],
  ),
});

export const createOrderController = async (
  req: Request<{}, {}, CreateOrderRequestData>,
  res: Response<{}, { session: Session }>,
) => {
  const { user } = res.locals.session;
  const parsed = orderSchema.safeParse(req.body);
  if (!parsed.success) {
    throw new AppError("Invalid order data", 400, parsed.error);
  }
  const orderData: CreateOrderRequestData = parsed.data;
  const { checkoutUrl, order } = await createOrderService(user.id, orderData);
  return success<CreateOrderResponseData>(
    res,
    "تم إنشاء الطلب بنجاح",
    { checkoutUrl, order },
    200,
  );
};
