import { Router } from "express";
import { getAllOrdersController } from "./controllers/getAllOrders.controller.js";
import { createOrderController } from "./controllers/createOrder.controller.js";

const router: Router = Router();

router.get("/", getAllOrdersController);
router.post("/", createOrderController);

export default router;
