import { categories } from "@/db/schema.js";

export type Category = typeof categories.$inferSelect;

export type AddCategoryData = Omit<
  Category,
  "id" | "slug" | "createdAt" | "updatedAt" | "slug"
>;
