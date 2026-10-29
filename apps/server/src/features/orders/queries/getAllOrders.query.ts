import { db } from "@/db/index.js";

export const getAllOrdersQuery = async (userId: string) => {
  return await db.query.orders.findMany({
    where: {
      userId: userId,
    },
  });
};
