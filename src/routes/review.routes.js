import express from "express";
import { createReviewController } from "../controllers/review.controller.js";

const router = express.Router();

router.post("/review", createReviewController);

export default router;