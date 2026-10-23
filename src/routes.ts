import { Router } from "express";

const router: Router = Router();

router.use(
  "/books",
  (await import("./features/books/books.routes.js")).default,
);

router.use(
  "/categories",
  (await import("./features/categories/categories.routes.js")).default,
);

export default router;
