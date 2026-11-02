import { db } from "@/db/index.js";
import { categories } from "@/db/schema.js";
import { nullToUndefined } from "@/lib/nullToUndefined.js";

export const getCategoriesQuery = async () => {
  const rows = await db.select().from(categories);
  return rows.map(nullToUndefined);
};
