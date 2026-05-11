import { processEvent } from "./services/gamification.engine.js";

// 🔥 simulação real
const result = processEvent({
  currentPoints: 290,
  pointsToAdd: 40, // compra + avaliação por exemplo
  role: "customer"
});

console.log("RESULTADO:");
console.log(result);