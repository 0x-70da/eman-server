import { Router } from "express";
import { authMiddleware } from "./middlewares/auth.middleware.js";

const router: Router = Router();

router.use(
  "/books",
  (await import("./features/books/books.routes.js")).default,
);

router.use(
  "/categories",
  (await import("./features/categories/categories.routes.js")).default,
);

router.use(
  "/orders",
  authMiddleware,
  (await import("./features/orders/orders.routes.js")).default,
);

export default router;
