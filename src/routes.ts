import { Router } from "express";

const router: Router = Router();

router.use(
  "/books",
  (await import("./features/books/books.routes.js")).default,
);

export default router;
