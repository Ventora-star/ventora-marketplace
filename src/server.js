import "dotenv/config";
import express from "express";
import cors from "cors";

// ✅ Prisma
import prisma from "./lib/prisma.js";

// ✅ Services
import eventService from "./services/event.service.js";
import ruleService from "./services/rule.service.js";
import leaderboardService from "./services/leaderboard.service.js";
import seasonService from "./services/season.service.js";
import recommendationService
from "./services/recommendation.service.js";
import recommendationController
from "./services/recommendation.controller.js";

import {
  createProduct,
  getAllProducts
} from "./services/product.service.js";

import {
  getUserRankingData
} from "./services/points.service.js";

import {
  getUserBadges
} from "./services/badge.service.js";

import productRoutes
from "./routes/product.routes.js";

import reviewRoutes
from "./routes/review.routes.js";

import flashSaleRoutes
from "./routes/flashSale.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use(productRoutes);

app.use(reviewRoutes);

app.use(flashSaleRoutes);

/*
|--------------------------------------------------------------------------
| HOME
|--------------------------------------------------------------------------
*/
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

/*
|--------------------------------------------------------------------------
| VIRAR VENDEDOR
|--------------------------------------------------------------------------
*/
app.post("/vendor-profile", async (req, res) => {

  try {

    const { userId, storeName } = req.body;

    const profile = await prisma.vendorProfile.create({
      data: {
        userId,
        storeName
      }
    });

    res.json(profile);

  } catch (error) {

    console.error("ERRO VENDOR PROFILE:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| RULES
|--------------------------------------------------------------------------
*/
app.post("/rules", async (req, res) => {

  try {

    const rule = await ruleService.createRule(req.body);

    res.json(rule);

  } catch (error) {

    console.error("ERRO CREATE RULE:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

app.get("/rules", async (req, res) => {

  try {

    const rules = await ruleService.getRules();

    res.json(rules);

  } catch (error) {

    console.error("ERRO GET RULES:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| EVENTS
|--------------------------------------------------------------------------
*/
app.post("/events", async (req, res) => {

  try {

    const event = await eventService.createEvent(req.body);

    res.json(event);

  } catch (error) {

    console.error("ERRO CREATE EVENT:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| LEDGER
|--------------------------------------------------------------------------
*/
app.get("/ledger/:userId", async (req, res) => {

  try {

    const ledger = await eventService.getUserLedger(
      req.params.userId
    );

    res.json(ledger);

  } catch (error) {

    console.error("ERRO LEDGER:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| USER RANKING
|--------------------------------------------------------------------------
*/
app.get("/ranking/:userId", async (req, res) => {

  try {

    const ranking = await getUserRankingData(
      req.params.userId
    );

    res.json(ranking);

  } catch (error) {

    console.error("ERRO RANKING:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| BADGES
|--------------------------------------------------------------------------
*/
app.get("/badges/:userId", async (req, res) => {

  try {

    const badges = await getUserBadges(
      req.params.userId
    );

    res.json(badges);

  } catch (error) {

    console.error("ERRO GET BADGES:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| PRODUCTS
|--------------------------------------------------------------------------
*/
app.post("/products", async (req, res) => {

  try {

    const product = await createProduct(req.body);

    res.json(product);

  } catch (error) {

    console.error("ERRO CREATE PRODUCT:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

app.get("/products", async (req, res) => {

  try {

    const products = await getAllProducts();

    res.json(products);

  } catch (error) {

    console.error("ERRO GET PRODUCTS:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| RECOMMENDATIONS
|--------------------------------------------------------------------------
*/
app.get(
  "/recommendations/:userId",

  recommendationController
    .getRecommendations
);

/*
|--------------------------------------------------------------------------
| RECOMENDAÇÕES VENTORA
|--------------------------------------------------------------------------
*/
app.get(
"/ventora-recommendations/:userId",

async (req, res) => {

try {

const recommendations =
await recommendationService
.getRecommendations(
req.params.userId
);

res.json({

title:
"Escolhidos pela Ventora",

subtitle:
"Selecionados com base no seu comportamento e interesses",

products:
recommendations

});

} catch (error) {

console.error(
"ERRO VENTORA RECOMMENDATIONS:",
error
);

res.status(500).json({
message:
error.message
});

}

});

/*
|--------------------------------------------------------------------------
| ITENS DO CARRINHO
|--------------------------------------------------------------------------
*/
app.get("/cart/:userId", async (req, res) => {

  try {

    const items =
      await eventService.getCartItems(req.params.userId);

    res.json(items);

  } catch (error) {

    console.error("ERRO GET CART:", error);

    res.status(500).json({
      message: error.message
    });

  }

});

/*
|--------------------------------------------------------------------------
| FAVORITOS
|--------------------------------------------------------------------------
*/
app.get("/favorites/:userId", async (req, res) => {

  try {

    const items =
      await eventService.getFavoriteItems(req.params.userId);

    res.json(items);

  } catch (error) {

    console.error("ERRO GET FAVORITES:", error);

    res.status(500).json({
      message: error.message
    });

  }

});

/*
|--------------------------------------------------------------------------
| LEADERBOARD GLOBAL
|--------------------------------------------------------------------------
*/
app.get("/leaderboard", async (req, res) => {

  try {

    const leaderboard =
      await leaderboardService.getLeaderboard();

    res.json(leaderboard);

  } catch (error) {

    console.error("ERRO LEADERBOARD:", error);

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| FINALIZAR TEMPORADA
|--------------------------------------------------------------------------
*/
app.post("/season/finish", async (req, res) => {

  try {

    const result =
      await seasonService.finishSeason();

    res.json(result);

  } catch (error) {

    console.error(
      "ERRO FINISH SEASON:",
      error
    );

    res.status(500).json({
      message: error.message,
      code: error.code,
      meta: error.meta
    });

  }

});

/*
|--------------------------------------------------------------------------
| HOME INTELIGENTE V1
|--------------------------------------------------------------------------
*/
app.get(
"/home/:userId",

async (req,res)=>{

try{

const recommendations =
await recommendationService
.getRecommendations(
req.params.userId
);

const trendingRaw =
await prisma.product.findMany({

orderBy:[
{sales:"desc"},
{cartAdds:"desc"},
{favorites:"desc"},
{views:"desc"},
{createdAt:"desc"}
],

take:10

});

const trending =
trendingRaw.map(
product=>({

...product,

badge:"hot",

reason:
"Produto em alta baseado na atividade da comunidade"

})
);

const newProductsRaw =
await prisma.product.findMany({

orderBy:{
createdAt:"desc"
},

take:10

});

const newProducts =
newProductsRaw.map(
product=>({

...product,

badge:"ventora",

reason:
"Escolhido pela Inteligência Ventora"

})
);

const recommendedIds =
new Set(
recommendations.map(
p=>p.id
)
);

const filteredTrending =
trending.filter(
p=>
!recommendedIds.has(
p.id
)
);

const trendingIds =
new Set(
filteredTrending.map(
p=>p.id
)
);

const filteredNew =
newProducts.filter(
p=>

!recommendedIds.has(
p.id
)

&&

!trendingIds.has(
p.id
)

);

const { hero } =
await recommendationService
.getHeroProduct();

res.json({

recommended:
recommendations,

trending:
filteredTrending,

newProducts:
filteredNew,

hero

});

}catch(error){

res.status(500).json({
message:
error.message
});

}

});

/*
|--------------------------------------------------------------------------
| START SERVER
|--------------------------------------------------------------------------
*/
const PORT = 3000;

app.listen(PORT, () => {
  console.log(
    `🔥 Servidor rodando em http://localhost:${PORT}`
  );
});