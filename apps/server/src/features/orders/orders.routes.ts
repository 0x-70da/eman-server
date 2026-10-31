import { Router } from "express";
import { getAllOrdersController } from "./controllers/getAllOrders.controller.js";
import { createOrderController } from "./controllers/createOrder.controller.js";
import { cancelOrderController } from "./controllers/cancelOrder.controller.js";
import { getOrderDetailsController } from "./controllers/getOrderDetails.controller.js";

const router: Router = Router();

router.get("/", getAllOrdersController);
router.post("/", createOrderController);
router.post("/:id/cancel", cancelOrderController);
router.get("/:id", getOrderDetailsController);

export default router;
