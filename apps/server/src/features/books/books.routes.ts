import { Router } from "express";
import { getAllBooksController } from "./controllers/getAllBooks.controller.js";
import { addBookController } from "./controllers/addBook.controller.js";
import { adminMiddleware } from "@/middlewares/admin.middleware.js";
import { deleteBookController } from "./controllers/deleteBook.controller.js";
import { updateBookController } from "./controllers/updateBook.controller.js";
import { getBookDetailsController } from "./controllers/getBookDetails.controller.js";
import { replaceBookController } from "./controllers/replaceBook.controller.js";

const router: Router = Router();

router.get("/", getAllBooksController);
router.post("/", adminMiddleware, addBookController);
router.delete("/:bookId", adminMiddleware, deleteBookController);
router.put("/:bookId", adminMiddleware, replaceBookController);
router.patch("/:bookId", adminMiddleware, updateBookController);
router.get("/:bookId", getBookDetailsController);

export default router;
