import prisma from "../lib/prisma.js";

/*
|--------------------------------------------------------------------------
| PEGAR OU CRIAR RANKING
|--------------------------------------------------------------------------
*/
export async function getOrCreateRanking(userId, role) {
  let ranking = await prisma.userRanking.findUnique({
    where: {
      userId_role: {
        userId,
        role
      }
    }
  });

  if (!ranking) {
    ranking = await prisma.userRanking.create({
      data: {
        userId,
        role
      }
    });
  }

  return ranking;
}

/*
|--------------------------------------------------------------------------
| DEFINIR RANK BASEADO NOS PONTOS
|--------------------------------------------------------------------------
*/
export function getRankFromPoints(points) {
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
| ATUALIZAR RANKING
|--------------------------------------------------------------------------
*/
export async function updateRanking(userId, role, pointsChange) {
  const ranking = await getOrCreateRanking(userId, role);

  // 🔥 aplicar boost
  const finalPoints = Math.floor(pointsChange * ranking.boost);

  const newPoints = ranking.points + finalPoints;

  const newRank = getRankFromPoints(newPoints);

  const updated = await prisma.userRanking.update({
    where: {
      id: ranking.id
    },
    data: {
      points: newPoints,
      rank: newRank
    }
  });

  return updated;
}
