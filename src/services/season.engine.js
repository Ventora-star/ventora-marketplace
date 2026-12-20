/*
|--------------------------------------------------------------------------
| RESET DE TEMPORADA
|--------------------------------------------------------------------------
*/

import { getRankByPoints } from "./ranking.engine.js";

/*
|--------------------------------------------------------------------------
| DEFINIR RANK APÓS RESET
|--------------------------------------------------------------------------
*/
export function getResetRank(finalPoints) {
  const finalRank = getRankByPoints(finalPoints);

  const prataRanks = ["PRATA_1", "PRATA_2", "PRATA_3"];
  const abovePrata = [
    "OURO_1","OURO_2","OURO_3",
    "PLATINA_1","PLATINA_2","PLATINA_3",
    "DIAMANTE_1","DIAMANTE_2","DIAMANTE_3",
    "MESTRE_1","MESTRE_2","VENTORA_SUPREMO"
  ];

    if (abovePrata.includes(finalRank)) {
    return "OURO_1";
  }

  return "BRONZE_1";
}

/*
|--------------------------------------------------------------------------
| BOOST DE RETORNO (30%)
|--------------------------------------------------------------------------
*/
export function applySeasonBoost(points) {
  return Math.floor(points * 1.30);
}

/*
|--------------------------------------------------------------------------
| BOOST POR BENEFÍCIOS NÃO USADOS
|--------------------------------------------------------------------------
*/
export function getUnusedRewardsBoost(unusedRewardsCount) {
  if (unusedRewardsCount <= 0) return 0;

  return 0.05; // +5%
}

/*
|--------------------------------------------------------------------------
| APLICAR BOOST TOTAL
|--------------------------------------------------------------------------
*/
export function applyTotalBoost(points, hasSeasonBoost, unusedRewardsCount) {
  let finalPoints = points;

    if (hasSeasonBoost) {
    finalPoints = Math.floor(finalPoints * 1.30);
  }

  if (unusedRewardsCount > 0) {
    finalPoints = Math.floor(finalPoints * 1.05);
  }

  return finalPoints;
}