import { Router } from "express";
import { authMiddleware } from "./middlewares/auth.middleware.js";

const router: Router = Router();

router.get("/health", (_req, res) => {
  res.status(200).json({ success: true, message: "Eman Bookstore API is running" });
});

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
