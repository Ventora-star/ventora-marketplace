import prisma from "../lib/prisma.js";

import { SEASON_REWARDS } from "../config/rewards.js";

import {
  createBadge
} from "./badge.service.js";

/*
|--------------------------------------------------------------------------
| FINALIZAR TEMPORADA
|--------------------------------------------------------------------------
*/
async function finishSeason() {

  const ranking = await prisma.userRanking.findMany({

    orderBy: {
      points: "desc"
    },

    include: {
      user: true
    }

  });

  for (let i = 0; i < ranking.length; i++) {

    const player = ranking[i];

    const position = i + 1;

    let reward = null;

    if (position === 1) {
      reward = SEASON_REWARDS.TOP_1;
    }

    else if (position <= 10) {
      reward = SEASON_REWARDS.TOP_10;
    }

    else if (position <= 100) {
      reward = SEASON_REWARDS.TOP_100;
    }

    if (!reward) continue;

    /*
    |--------------------------------------------------------------------------
    | APLICA BOOST
    |--------------------------------------------------------------------------
    */
    await prisma.userRanking.update({

      where: {
        id: player.id
      },

      data: {
        boost: reward.boost
      }

    });

    /*
    |--------------------------------------------------------------------------
    | CRIA BADGE
    |--------------------------------------------------------------------------
    */
    await createBadge({

      userId: player.userId,

      code: reward.badge,

      name: reward.badge,

      description:
        `Recompensa da temporada Ventora.`,

      rarity: "LENDARIO"

    });

  }

  return {
    success: true,
    playersProcessed: ranking.length
  };

}

export default {
  finishSeason
};