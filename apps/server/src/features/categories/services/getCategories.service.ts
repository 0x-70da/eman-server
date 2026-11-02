import { getCategoriesQuery } from "../queries/getCategories.query.js";

export const getCategoriesService = async () => {
  const categories = await getCategoriesQuery();
  return categories;
};
