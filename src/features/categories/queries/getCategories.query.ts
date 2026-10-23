import { db } from "@/db/index.js";
import { categories } from "@/db/schema.js";

export const getCategoriesQuery = async () => {
  return await db.select().from(categories);
};
