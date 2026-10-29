import { AppError } from "@/lib/errors.js";
import { getAllOrdersQuery } from "../queries/getAllOrders.query.js";

export const getAllOrdersService = async (userId: string) => {
  const orders = await getAllOrdersQuery(userId);
  if (!orders) {
    throw new AppError("Failed to fetch orders", 500);
  }
  return orders;
};
