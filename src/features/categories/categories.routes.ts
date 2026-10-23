import { Router } from "express";
import { getCategoriesController } from "./controllers/getCategories.controller.js";

const router: Router = Router();

router.get("/", getCategoriesController);

export default router;
