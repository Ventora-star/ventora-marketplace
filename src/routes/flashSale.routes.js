import { Router } from "express";
import { createFlashSaleHandler } from "../controllers/flashSale.controller.js";

const router = Router();

router.post("/flash-sales", createFlashSaleHandler);

export default router;