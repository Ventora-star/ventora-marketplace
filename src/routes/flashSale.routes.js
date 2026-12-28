import { Router } from "express";
import { createFlashSaleHandler, getActiveFlashSalesHandler } from "../controllers/flashSale.controller.js";

const router = Router();

router.post("/flash-sales", createFlashSaleHandler);

router.get("/flash-sales/active", getActiveFlashSalesHandler);

export default router;