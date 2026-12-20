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

/*
|--------------------------------------------------------------------------
| BADGE POR RANK
|--------------------------------------------------------------------------
*/
export async function createRankBadge({
  userId,
  rank
}) {

  const badges = {

  /*
  |--------------------------------------------------------------------------
  | BRONZE
  |--------------------------------------------------------------------------
  */
  BRONZE_1: {
    code: "BRONZE_1",
    name: "Bronze I",
    description: "Primeiros passos na Ventora.",
    rarity: "COMUM"
  },

  BRONZE_2: {
    code: "BRONZE_2",
    name: "Bronze II",
    description: "Evoluindo na plataforma.",
    rarity: "COMUM"
  },

  BRONZE_3: {
    code: "BRONZE_3",
    name: "Bronze III",
    description: "Subiu para Bronze III.",
    rarity: "COMUM"
  },

  /*
  |--------------------------------------------------------------------------
  | PRATA
  |--------------------------------------------------------------------------
  */
  PRATA_1: {
    code: "PRATA_1",
    name: "Prata I",
    description: "Entrou na divisão Prata.",
    rarity: "INCOMUM"
  },

  PRATA_2: {
    code: "PRATA_2",
    name: "Prata II",
    description: "Subiu para Prata II.",
    rarity: "INCOMUM"
  },

  PRATA_3: {
    code: "PRATA_3",
    name: "Prata III",
    description: "Subiu para Prata III.",
    rarity: "INCOMUM"
  },

  /*
  |--------------------------------------------------------------------------
  | OURO
  |--------------------------------------------------------------------------
  */
  OURO_1: {
    code: "OURO_1",
    name: "Elite Ouro I",
    description: "Alcançou Ouro I.",
    rarity: "RARO"
  },

  OURO_2: {
    code: "OURO_2",
    name: "Elite Ouro II",
    description: "Subiu para Ouro II.",
    rarity: "RARO"
  },

  OURO_3: {
    code: "OURO_3",
    name: "Elite Ouro III",
    description: "Subiu para Ouro III.",
    rarity: "RARO"
  },

  /*
  |--------------------------------------------------------------------------
  | PLATINA
  |--------------------------------------------------------------------------
  */
  PLATINA_1: {
    code: "PLATINA_1",
    name: "Platina I",
    description: "Entrou na elite Platina.",
    rarity: "EPICO"
  },

  PLATINA_2: {
    code: "PLATINA_2",
    name: "Platina II",
    description: "Subiu para Platina II.",
    rarity: "EPICO"
  },

  PLATINA_3: {
    code: "PLATINA_3",
    name: "Platina III",
    description: "Subiu para Platina III.",
    rarity: "EPICO"
  },

  /*
  |--------------------------------------------------------------------------
  | DIAMANTE
  |--------------------------------------------------------------------------
  */
  DIAMANTE_1: {
    code: "DIAMANTE_1",
    name: "Diamante I",
    description: "Alcançou Diamante I.",
    rarity: "LENDARIO"
  },

  DIAMANTE_2: {
    code: "DIAMANTE_2",
    name: "Diamante II",
    description: "Subiu para Diamante II.",
    rarity: "LENDARIO"
  },

  DIAMANTE_3: {
    code: "DIAMANTE_3",
    name: "Diamante III",
    description: "Subiu para Diamante III.",
    rarity: "LENDARIO"
  },

  /*
  |--------------------------------------------------------------------------
  | MESTRE
  |--------------------------------------------------------------------------
  */
    MESTRE_1: {
    code: "MESTRE_1",
    name: "Mestre Ventora I",
    description: "Entrou para os Mestres.",
    rarity: "MITICO"
  },

    MESTRE_2: {
    code: "MESTRE_2",
    name: "Mestre Ventora II",
    description: "Subiu para Mestre II.",
    rarity: "MITICO"
  },

    /*
  |--------------------------------------------------------------------------
  | VENTORA SUPREMO
  |--------------------------------------------------------------------------
  */
  VENTORA_SUPREMO: {
    code: "VENTORA_SUPREMO",
    name: "Ventora Supremo",
    description: "Top elite da Ventora.",
    rarity: "EXOTICO"
  }

};
  const badge = badges[rank];

  if (!badge) return null;

  return await createBadge({
    userId,
    ...badge
  });

}