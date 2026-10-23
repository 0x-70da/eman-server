import { Router } from "express";
import { getAllBooksController } from "./controllers/getAllBooks.controller.js";
import { addBookController } from "./controllers/addBook.controller.js";
import { adminMiddleware } from "@/middlewares/admin.middleware.js";
import { deleteBookController } from "./controllers/deleteBook.controller.js";
import { updateBookController } from "./controllers/updateBook.controller.js";

const router: Router = Router();

router.get("/", getAllBooksController);
router.post("/", adminMiddleware, addBookController);
router.delete("/:bookId", adminMiddleware, deleteBookController);
router.patch("/:bookId", adminMiddleware, updateBookController);

export default router;
