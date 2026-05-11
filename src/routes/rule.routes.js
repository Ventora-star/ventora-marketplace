import express from "express";
import {
  getRules,
  createRule,
  toggleRule,
  deleteRule
} from "../controllers/rule.controller.js";

const router = express.Router();

router.get("/", getRules);
router.post("/", createRule);
router.patch("/:id/toggle", toggleRule);
router.delete("/:id", deleteRule);

export default router;
