import prisma from "../lib/prisma.js";
import { addPoints, removePoints } from "./points.service.js";

/*
|--------------------------------------------------------------------------
| EXECUTAR REGRAS DINÂMICAS
|--------------------------------------------------------------------------
*/
export async function applyRules({ userId, type }) {
  const rules = await prisma.rule.findMany({
    where: {
      type,
      active: true
    }
  });

  for (const rule of rules) {
    if (rule.action === "ADD_POINTS") {
      await addPoints({
        userId,
        points: rule.points,
        reason: rule.name
      });
    }

    if (rule.action === "REMOVE_POINTS") {
      await removePoints({
        userId,
        points: rule.points,
        reason: rule.name
      });
    }
  }
}