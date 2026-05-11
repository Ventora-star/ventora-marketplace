import { Router } from "express";
import { createFlashSaleHandler } from "../controllers/flashSale.controller.js";

const router = Router();

router.post("/", createFlashSaleHandler);

export default router;