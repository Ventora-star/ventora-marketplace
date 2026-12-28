import { Router } from "express";
import { createFlashSaleHandler, getActiveFlashSalesHandler, getFlashSaleCouponsHandler } from "../controllers/flashSale.controller.js";

const router = Router();

router.post("/flash-sales", createFlashSaleHandler);

router.get("/flash-sales/active", getActiveFlashSalesHandler);

router.get("/flash-sales/coupons/:userId", getFlashSaleCouponsHandler);

export default router;