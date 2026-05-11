import { processEvent } from "./services/gamification.engine.js";

let currentPoints = 290;

function simulateEvent(pointsToAdd) {
  const result = processEvent({
    currentPoints,
    pointsToAdd,
    role: "customer"
  });

  currentPoints = result.newPoints;

  return result;
}

// 🔥 simulação
const result = simulateEvent(40);

console.log(result);