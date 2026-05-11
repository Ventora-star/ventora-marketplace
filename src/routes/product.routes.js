import express from "express";
import {
  createProductController,
  getAllProductsController
} from "../controllers/product.controller.js";

const router = express.Router();

router.post("/products", createProductController);
router.get("/products", getAllProductsController);

export default router;