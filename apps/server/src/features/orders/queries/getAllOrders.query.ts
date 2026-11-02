import { db } from "@/db/index.js";
import { nullToUndefined } from "@/lib/nullToUndefined.js";

export const getAllOrdersQuery = async (userId: string) => {
  const rows = await db.query.orders.findMany({
    where: {
      userId: userId,
    },
  });
  return rows.map(nullToUndefined);
};
