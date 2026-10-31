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
  return rows;
};
