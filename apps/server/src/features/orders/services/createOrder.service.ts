import { createStripeCheckout } from "@/features/orders/services/stripe.service.js";
import { createOrderQuery } from "../queries/createOrder.query.js";
import { cancelUnpaidOrder } from "../queries/cancelUnpaidOrder.query.js";
import { AppError } from "@/lib/errors.js";
import { CreateOrderRequestData } from "@workspace/types";

export const createOrderService = async (
  userId: string,
  orderData: CreateOrderRequestData,
) => {
  const { items, order } = await createOrderQuery(userId, orderData);

  if (orderData.paymentProvider === "stripe") {
    try {
      const checkoutUrl = await createStripeCheckout(order, items);
      return { order, checkoutUrl };
    } catch (err) {
      await cancelUnpaidOrder(order.id, "stripe session creation failed");
      throw new AppError("Failed to create stripe checkout session", 500, err);
    }
  } else {
    throw new AppError("Payment provider not supported yet", 500);
  }
};
