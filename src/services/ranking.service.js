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
  if (points >= 2500) return "MESTRE_SUPREMO";

  if (points >= 1801) return "MESTRE_2";
  if (points >= 1671) return "MESTRE_1";

  if (points >= 1561) return "DIAMANTE_3";
  if (points >= 1451) return "DIAMANTE_2";
  if (points >= 1301) return "DIAMANTE_1";

  if (points >= 1201) return "PLATINA_3";
  if (points >= 1091) return "PLATINA_2";
  if (points >= 981) return "PLATINA_1";

  if (points >= 871) return "OURO_3";
  if (points >= 761) return "OURO_2";
  if (points >= 651) return "OURO_1";

  if (points >= 541) return "PRATA_3";
  if (points >= 421) return "PRATA_2";
  if (points >= 301) return "PRATA_1";

  if (points >= 201) return "BRONZE_3";
  if (points >= 101) return "BRONZE_2";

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
