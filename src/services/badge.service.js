import prisma from "../lib/prisma.js";

/*
|--------------------------------------------------------------------------
| CRIAR BADGE
|--------------------------------------------------------------------------
*/
export async function createBadge({
  userId,
  code,
  name,
  description,
  rarity
}) {

  // 🔥 evita badge duplicada
  const existingBadge = await prisma.badge.findFirst({
    where: {
      userId,
      code
    }
  });

  if (existingBadge) {
    return existingBadge;
  }

  return await prisma.badge.create({
    data: {
      userId,
      code,
      name,
      description,
      rarity
    }
  });

}

/*
|--------------------------------------------------------------------------
| PEGAR BADGES DO USUÁRIO
|--------------------------------------------------------------------------
*/
export async function getUserBadges(userId) {

  return await prisma.badge.findMany({
    where: {
      userId
    },
    orderBy: {
      createdAt: "desc"
    }
  });

}