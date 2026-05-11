import { getRankByPoints, checkRankUp } from "./services/ranking.engine.js";
import { getRewards } from "./services/reward.engine.js";

// 🔥 simulação de subida de rank
const oldPoints = 290;
const newPoints = 320;

console.log("PONTOS ANTIGOS:", oldPoints);
console.log("PONTOS NOVOS:", newPoints);

const rankInfo = checkRankUp(oldPoints, newPoints);

if (rankInfo.rankUp) {
  console.log("\n🚀 SUBIU DE RANK!");
  console.log("DE:", rankInfo.from);
  console.log("PARA:", rankInfo.to);

  const rewards = getRewards(rankInfo.to, "customer");

  console.log("\n🎁 RECOMPENSAS LIBERADAS:");
  console.log(rewards);
} else {
  console.log("\n😐 NÃO SUBIU DE RANK");
}