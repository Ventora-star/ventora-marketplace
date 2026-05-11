import "dotenv/config";
import express from "express";
import cors from "cors";

// ✅ Prisma simples (correto)
import prisma from "./lib/prisma.js";

import eventService from "./services/event.service.js";
import ruleService from "./services/rule.service.js";
import { createProduct, getAllProducts } from "./services/product.service.js";

// 🔥 RANKING
import { getUserPoints, getUserRank } from "./services/points.service.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("🔥 Ventora API rodando");
});

/*
|--------------------------------------------------------------------------
| USER
|--------------------------------------------------------------------------
*/
app.post("/users", async (req, res) => {
  try {
    const user = await prisma.user.create({
      data: {
        email: req.body.email,
        name: req.body.name
      }
    });

    res.json(user);
  } catch (error) {
    console.error("ERRO CREATE USER:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });
  }
});

/*
|--------------------------------------------------------------------------
| LISTAR USERS
|--------------------------------------------------------------------------
*/
app.get("/users", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.json(users);
  } catch (error) {
    console.error("ERRO GET USERS:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });
  }
});