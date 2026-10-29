import { z } from "zod";
import { deleteBookQuery } from "../queries/deleteBook.query.js";
import { AppError } from "@/lib/errors.js";

const deleteBookSchema = z.guid().nonempty("Book ID is required");

type DeleteBookSchema = z.infer<typeof deleteBookSchema>;

export const deleteBookService = async (bookId: DeleteBookSchema) => {
  const validatedBookId = deleteBookSchema.safeParse(bookId);
  if (!validatedBookId.success) {
    throw new AppError("Invalid Book ID", 400);
  }
  await deleteBookQuery(validatedBookId.data);
};
