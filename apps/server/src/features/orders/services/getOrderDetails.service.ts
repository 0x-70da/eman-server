import { AppError } from "@/lib/errors.js";
import { getOrderDetailsQuery } from "../queries/getOrderDetails.query.js";

export const getOrderDetailsService = async (
  userId: string,
  orderId: string,
) => {
  const orderDetails = await getOrderDetailsQuery(orderId, userId);

  if (!orderDetails) throw new AppError("Order not found", 404);

  return orderDetails;
};
