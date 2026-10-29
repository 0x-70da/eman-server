import { z } from "zod";

export const updateBookSchema = z
  .object({
    categoryId: z.guid().nonempty("Category ID is required").optional(),
    title: z
      .string()
      .trim()
      .min(1, "Title is required")
      .max(255, "Title must be less than 255 characters")
      .optional(),
    description: z
      .string()
      .trim()
      .max(1000, "Description must be less than 1000 characters")
      .optional(),
    price: z.coerce
      .number({ error: "Price must be a number" })
      .min(5, "Price must be at least 5")
      .max(9_999_999_999.99, "Price is too large")
      .refine(
        (v) =>
          Number.isInteger(Math.round(v * 100)) &&
          Math.abs(v * 100 - Math.round(v * 100)) < 1e-6,
        {
          message: "Price can have at most 2 decimal places",
        },
      )
      .transform((v) => v.toFixed(2))
      .optional(),
    quantity: z
      .number()
      .int()
      .nonnegative("Quantity must be a non-negative integer")
      .refine((value) => value > 0, {
        message: "Quantity must be greater than 0",
      })
      .optional(),
    author: z.string().trim().min(1, "Author name is required").optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field is required",
  });

export type UpdateBookSchema = z.infer<typeof updateBookSchema>;
