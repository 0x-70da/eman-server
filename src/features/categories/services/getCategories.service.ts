import { AppError } from "@/lib/errors.js";
import { getCategoriesQuery } from "../queries/getCategories.query.js";

export const getCategoriesService = async () => {
  const categories = await getCategoriesQuery();
  if (!categories) {
    throw new AppError("Failed to Load Categories", 500);
  }
  return categories;
};
