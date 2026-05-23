import prisma from "../lib/prisma.js";

import { processEvent } from "./gamification.engine.js";
import { getUserPoints } from "./points.service.js";
import { CURRENT_SEASON } from "../config/season.js";
import { createBadge } from "./badge.service.js";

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
        type: data.type
      }
    });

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
| BADGE: PRIMEIRA COMPRA
|--------------------------------------------------------------------------
*/
if (data.type === "PURCHASE") {

  await createBadge({
    userId: data.userId,
    code: "BETA_PIONEIRO",
    name: "Beta Pioneiro",
    description: "Participou das primeiras temporadas da Ventora.",
    rarity: "RARO"
  });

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

  }

};

export default eventService;