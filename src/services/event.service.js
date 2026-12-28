import prisma from "../lib/prisma.js";

import { processEvent } from "./gamification.engine.js";
import { getUserPoints } from "./points.service.js";
import { CURRENT_SEASON } from "../config/season.js";
import {
  createBadge,
  createRankBadge
} from "./badge.service.js";
import { grantBenefit } from "./benefit-wallet.service.js";

const eventService = {

  /*
  |--------------------------------------------------------------------------
  | CRIAR EVENTO + APLICAR REGRAS + GAMIFICAÇÃO 🔥
  |--------------------------------------------------------------------------
  */
  async createEvent(data) {

    // 🔥 ANTI-SPAM PURCHASE
if (data.type === "PURCHASE") {

  const recentPurchase = await prisma.userEvent.findFirst({

    where: {
      userId: data.userId,
      type: "PURCHASE",
      createdAt: {
        gte: new Date(Date.now() - 60 * 1000)
      }
    }

  });

  if (recentPurchase) {

    throw new Error(
      "PURCHASE cooldown ativo. Aguarde 1 minuto."
    );

  }

}

    // 🔥 1. cria evento
    const event = await prisma.userEvent.create({
  data: {
    userId: data.userId,
    productId: data.productId || null,
    type: data.type,
    duration: data.duration || null,
    metadata: data.metadata || null
  }
});

/*
|--------------------------------------------------------------------------
| ATUALIZAR MÉTRICAS DO PRODUTO
|--------------------------------------------------------------------------
*/
if (data.productId) {

  const updateData = {};

  if (data.type === "VIEW_START") {

  updateData.views = {
    increment: 1
  };

}

  if (data.type === "FAVORITE") {
    updateData.favorites = {
      increment: 1
    };
  }

  if (data.type === "ADD_TO_CART") {
    updateData.cartAdds = {
      increment: 1
    };
  }

  if (data.type === "PURCHASE") {
    updateData.sales = {
      increment: 1
    };
  }

  if (Object.keys(updateData).length) {

    await prisma.product.update({

      where: {
        id: data.productId
      },

      data: updateData

    });

  }

}

    // 🔥 2. busca regras ativas
    const rules = await prisma.rule.findMany({
      where: {
        type: data.type,
        active: true
      }
    });

    let totalPointsToAdd = 0;

    // 🔥 3. calcula total de pontos
    for (const rule of rules) {

      if (rule.action === "ADD_POINTS") {
        totalPointsToAdd += rule.points;
      }

      if (rule.action === "REMOVE_POINTS") {
        totalPointsToAdd -= Math.abs(rule.points);
      }

    }

    // 🔥 4. pega pontos atuais
    const currentPoints = await getUserPoints(data.userId);

    // 🔥 5. roda engine de gamificação
    const result = processEvent({
      currentPoints,
      pointsToAdd: totalPointsToAdd,
      role: "customer"
    });

    // 🔥 6. salva pontos no ledger
    if (totalPointsToAdd !== 0) {

      await prisma.ledger.create({
        data: {
          userId: data.userId,
          points: totalPointsToAdd,
          reason: `EVENT_${data.type}`
        }
      });

    }

    // 🔥 6.1 salva ranking persistente
    await prisma.userRanking.upsert({

      where: {
        userId_role: {
          userId: data.userId,
          role: "CUSTOMER"
        }
      },

      update: {
  points: result.newPoints,
  rank: result.to,
  season: CURRENT_SEASON
},

      create: {
  userId: data.userId,
  role: "CUSTOMER",
  points: result.newPoints,
  rank: result.to,
  season: CURRENT_SEASON
}

    });

    /*
|--------------------------------------------------------------------------
| BADGES
|--------------------------------------------------------------------------
*/
if (data.type === "PURCHASE") {

  try {

    await createBadge({
      userId: data.userId,
      code: "BETA_PIONEIRO",
      name: "Beta Pioneiro",
      description: "Participou das primeiras temporadas da Ventora.",
      rarity: "RARO"
    });

  } catch (error) {

    console.log("Badge já existe.");

  }

}

/*
|--------------------------------------------------------------------------
| BADGE POR RANK
|--------------------------------------------------------------------------
*/
if (result.rankUp) {

  try {

    await createRankBadge({
      userId: data.userId,
      rank: result.to
    });

  } catch (error) {

    console.log("Badge de rank já existe.");

  }

}

       // 🔥 7. salvar recompensas
    if (result.rankUp && result.rewards.length > 0) {

      for (const reward of result.rewards) {

        await prisma.ledger.create({
          data: {
            userId: data.userId,
            points: 0,
            reason: `REWARD_${reward}`
          }
        });

        await grantBenefit({
          userId: data.userId,
          code: reward,
          role: "CUSTOMER",
          source: "RANK_UP"
        });

      }

    }

    return {
      event,
      gamification: result
    };

  },

  /*
  |--------------------------------------------------------------------------
  | PEGAR HISTÓRICO DE PONTOS
  |--------------------------------------------------------------------------
  */
    async getUserLedger(userId) {

    return await prisma.ledger.findMany({
      where: {
        userId
      },

      orderBy: {
        createdAt: "desc"
      }
    });

  },

  /*
  |--------------------------------------------------------------------------
  | ITENS DO CARRINHO / FAVORITOS — produtos distintos por tipo de evento,
  | do mais recente para o mais antigo.
  |--------------------------------------------------------------------------
  */
  async getProductsByEventType(userId, type) {

    const events = await prisma.userEvent.findMany({
      where: {
        userId,
        type,
        productId: { not: null }
      },
      orderBy: { createdAt: "desc" },
      select: { productId: true }
    });

    const productIds = [...new Set(events.map((e) => e.productId))];

    if (productIds.length === 0) return [];

    const products = await prisma.product.findMany({
      where: { id: { in: productIds } }
    });

    const byId = new Map(products.map((p) => [p.id, p]));

    return productIds.map((id) => byId.get(id)).filter(Boolean);

  },

  async getCartItems(userId) {
    return await this.getProductsByEventType(userId, "ADD_TO_CART");
  },

    async getFavoriteItems(userId) {
    return await this.getProductsByEventType(userId, "FAVORITE");
  }

};

export default eventService;