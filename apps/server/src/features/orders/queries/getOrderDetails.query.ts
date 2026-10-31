import { db } from "@/db/index.js";

export const getOrderDetailsQuery = async (orderId: string, userId: string) => {
  const rows = await db.query.orders.findFirst({
    where: { id: orderId, userId },
    with: {
      orderItems: true,
      payments: {
        columns: {
          id: true,
          provider: true,
          status: true,
          amount: true,
          currency: true,
          paidAt: true,
        },
      },
    },
  });
  if (!rows) return null;

  const { orderItems, payments, ...order } = rows;
  return {
    order,
    orderItems,
    payment: payments[0] ?? null,
  };
};
