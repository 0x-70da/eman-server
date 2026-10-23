import { AppError } from "@/lib/errors.js";
import { updateBookData } from "../books.types.js";
import { updateBookSchema } from "../schema/updateBook.schema.js";
import { updateBookQuery } from "../queries/updateBook.query.js";

export const updateBookService = async (
  bookId: string,
  data: updateBookData,
) => {
  const validatedData = updateBookSchema.safeParse(data);
  if (!validatedData.success) {
    throw new AppError(
      validatedData.error.issues[0]?.message || "Invalid Input Data",
      400,
    );
  }

  await updateBookQuery(bookId, validatedData.data);
};
