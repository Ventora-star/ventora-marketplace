import prisma from "../lib/prisma.js";

/*
|--------------------------------------------------------------------------
| ADICIONAR PONTOS
|--------------------------------------------------------------------------
*/
export async function addPoints({ userId, points, reason }) {
  return await prisma.ledger.create({
    data: {
      userId,
      points,
      reason
    }
  });
}

/*
|--------------------------------------------------------------------------
| REMOVER PONTOS (penalização)
|--------------------------------------------------------------------------
*/
export async function removePoints({ userId, points, reason }) {
  return await prisma.ledger.create({
    data: {
      userId,
      points: -Math.abs(points),
      reason
    }
  });
}

/*
|--------------------------------------------------------------------------
| PEGAR TOTAL DE PONTOS DO USUÁRIO
|--------------------------------------------------------------------------
*/
export async function getUserPoints(userId) {
  const result = await prisma.ledger.aggregate({
    where: { userId },
    _sum: {
      points: true
    }
  });

  return result._sum.points || 0;
}

/*
|--------------------------------------------------------------------------
| DEFINIR RANKING COMPLETO (BASEADO NO SEU SISTEMA)
|--------------------------------------------------------------------------
*/
export function getUserRank(points) {
  if (points >= 5500) return "VENTORA_SUPREMO";

  if (points >= 4501) return "MESTRE_2";
  if (points >= 3671) return "MESTRE_1";

  if (points >= 3261) return "DIAMANTE_3";
  if (points >= 2951) return "DIAMANTE_2";
  if (points >= 2601) return "DIAMANTE_1";

  if (points >= 2201) return "PLATINA_3";
  if (points >= 2091) return "PLATINA_2";
  if (points >= 1881) return "PLATINA_1";

  if (points >= 1671) return "OURO_3";
  if (points >= 1461) return "OURO_2";
  if (points >= 1251) return "OURO_1";

  if (points >= 1041) return "PRATA_3";
  if (points >= 821) return "PRATA_2";
  if (points >= 601) return "PRATA_1";

  if (points >= 401) return "BRONZE_3";
  if (points >= 201) return "BRONZE_2";

  return "BRONZE_1";
}

/*
|--------------------------------------------------------------------------
| PEGAR USUÁRIO COMPLETO COM RANKING
|--------------------------------------------------------------------------
*/
export async function getUserRankingData(userId) {
  const points = await getUserPoints(userId);
  const rank = getUserRank(points);

  return {
    userId,
    points,
    rank
  };
}