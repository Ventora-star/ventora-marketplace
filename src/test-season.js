import {
  getResetRank,
  applyTotalBoost
} from "./services/season.engine.js";

// 🔥 simulação
const finalPoints = 1400; // terminou diamante
const unusedRewards = 3;

console.log("🏁 FIM DA TEMPORADA");
console.log("PONTOS FINAIS:", finalPoints);

// reset
const newRank = getResetRank(finalPoints);
console.log("🔁 RANK APÓS RESET:", newRank);

// boost
const boostedPoints = applyTotalBoost(
  finalPoints,
  true,
  unusedRewards
);

console.log("⚡ PONTOS COM BOOST:", boostedPoints);