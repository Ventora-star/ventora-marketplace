import prisma from "../lib/prisma.js";

import { processEvent } from "./gamification.engine.js";
import { getUserPoints } from "./points.service.js";

const eventService = {

  /*
  |--------------------------------------------------------------------------
  | CRIAR EVENTO + APLICAR REGRAS + GAMIFICAÇÃO 🔥
  |--------------------------------------------------------------------------
  */
  async createEvent(data) {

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
      role: "customer" // depois automatizamos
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

    // 🔥 7. salvar recompensas (simples por enquanto)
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
      where: { userId },
      orderBy: {
        createdAt: "desc"
      }
    });
  }

};

export default eventService;