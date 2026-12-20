/*
|--------------------------------------------------------------------------
| RANK CONFIG (FONTE DA VERDADE)
|--------------------------------------------------------------------------
*/

export const RANKS = [
  { name: "BRONZE_1", min: 0 },
  { name: "BRONZE_2", min: 201 },
  { name: "BRONZE_3", min: 401 },

  { name: "PRATA_1", min: 601 },
  { name: "PRATA_2", min: 821 },
  { name: "PRATA_3", min: 1041 },

  { name: "OURO_1", min: 1251 },
  { name: "OURO_2", min: 1461 },
  { name: "OURO_3", min: 1671 },

  { name: "PLATINA_1", min: 1881 },
  { name: "PLATINA_2", min: 2091 },
  { name: "PLATINA_3", min: 2201 },

  { name: "DIAMANTE_1", min: 2601 },
  { name: "DIAMANTE_2", min: 2951 },
  { name: "DIAMANTE_3", min: 3261 },

  { name: "MESTRE_1", min: 3671 },
  { name: "MESTRE_2", min: 4501 },

  { name: "VENTORA_SUPREMO", min: 5500 }
];

/*
|--------------------------------------------------------------------------
| GET RANK
|--------------------------------------------------------------------------
*/
export function getRankByPoints(points) {
  let current = RANKS[0];

  for (const rank of RANKS) {
    if (points >= rank.min) {
      current = rank;
    }
  }

  return current.name;
}

/*
|--------------------------------------------------------------------------
| DETECTAR SUBIDA DE RANK
|--------------------------------------------------------------------------
*/
export function checkRankUp(oldPoints, newPoints) {
  const oldRank = getRankByPoints(oldPoints);
  const newRank = getRankByPoints(newPoints);

  const oldIndex = RANKS.findIndex((r) => r.name === oldRank);
  const newIndex = RANKS.findIndex((r) => r.name === newRank);

  if (newIndex > oldIndex) {
    return {
      rankUp: true,
      rankDown: false,
      from: oldRank,
      to: newRank
    };
  }

  if (newIndex < oldIndex) {
    return {
      rankUp: false,
      rankDown: true,
      from: oldRank,
      to: newRank
    };
  }

  return {
    rankUp: false,
    rankDown: false
  };
}