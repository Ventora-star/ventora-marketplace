/*
|--------------------------------------------------------------------------
| RANK CONFIG (FONTE DA VERDADE)
|--------------------------------------------------------------------------
*/

export const RANKS = [
  { name: "BRONZE_1", min: 0 },
  { name: "BRONZE_2", min: 101 },
  { name: "BRONZE_3", min: 201 },

  { name: "PRATA_1", min: 301 },
  { name: "PRATA_2", min: 421 },
  { name: "PRATA_3", min: 541 },

  { name: "OURO_1", min: 651 },
  { name: "OURO_2", min: 761 },
  { name: "OURO_3", min: 871 },

  { name: "PLATINA_1", min: 981 },
  { name: "PLATINA_2", min: 1091 },
  { name: "PLATINA_3", min: 1201 },

  { name: "DIAMANTE_1", min: 1301 },
  { name: "DIAMANTE_2", min: 1451 },
  { name: "DIAMANTE_3", min: 1561 },

  { name: "MESTRE_1", min: 1671 },
  { name: "MESTRE_2", min: 1801 },

  { name: "MESTRE_SUPREMO", min: 2500 }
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