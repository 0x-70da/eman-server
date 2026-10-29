import { addBookQuery } from "../queries/addBook.query.js";
import { AppError } from "@/lib/errors.js";
import { addBookSchema } from "../schema/addBook.schema.js";
import { AddBookData } from "../books.types.js";

export const addBookService = async (data: AddBookData) => {
  const validatedInputs = addBookSchema.safeParse(data);

  if (!validatedInputs.success) {
    console.log(validatedInputs.error.issues);
    throw new AppError(
      validatedInputs.error.issues[0]?.message || "Invalid Input Data",
      400,
    );
  }

  await addBookQuery(validatedInputs.data);
};
