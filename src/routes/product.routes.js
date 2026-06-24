import express from "express";

import {
  createProductController,
  getAllProductsController,
  update
} from "../controllers/product.controller.js";

const router = express.Router();

router.post(
  "/products",
  createProductController
);

router.get(
  "/products",
  getAllProductsController
);

router.patch(
  "/products/:id",
  update
);

export default router;