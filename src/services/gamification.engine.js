import { checkRankUp } from "./ranking.engine.js";
import { getRewards } from "./reward.engine.js";

/*
|--------------------------------------------------------------------------
| PROCESSAR EVENTO (SEM BANCO)
|--------------------------------------------------------------------------
*/
export function processEvent({
  currentPoints,
  pointsToAdd,
  role // "customer" ou "vendor"
}) {
  const oldPoints = currentPoints;
  const newPoints = currentPoints + pointsToAdd;

  const rankCheck = checkRankUp(oldPoints, newPoints);

  let rewards = [];

  if (rankCheck.rankUp) {
    rewards = getRewards(rankCheck.to, role);
  }

  return {
    oldPoints,
    newPoints,
    ...rankCheck,
    rewards
  };
}