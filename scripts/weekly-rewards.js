import prisma from "../src/lib/prisma.js";
import { CURRENT_SEASON } from "../src/config/season.js";
import { grantBenefit } from "../src/services/benefit-wallet.service.js";

/*
|--------------------------------------------------------------------------
| BENEFÍCIOS SEMANAIS POR PATENTE — só o subconjunto semanal
|--------------------------------------------------------------------------
*/
const WEEKLY_REWARDS = {
  BRONZE_1: {
    customer: [],
    vendor: [{ code: "1_flash_sale", quantity: 1 }]
  },
  PRATA_1: {
    customer: [],
    vendor: [{ code: "2_flash_sale", quantity: 2 }]
  },
  OURO_1: {
    customer: [{ code: "cupom_5_semanal", quantity: 1 }],
    vendor: []
  },
  DIAMANTE_1: {
    customer: [],
    vendor: [{ code: "3_flash_sale", quantity: 3 }]
  },
  VENTORA_SUPREMO: {
    customer: [],
    vendor: [{ code: "4_flash_sale", quantity: 4 }]
  }
};

/*
|--------------------------------------------------------------------------
| INÍCIO DA SEMANA — segunda-feira, 00:00
|--------------------------------------------------------------------------
*/
function getWeekStart() {
  const now = new Date();
  const day = now.getDay();
  const daysSinceMonday = (day + 6) % 7;
  const start = new Date(now);
  start.setDate(now.getDate() - daysSinceMonday);
  start.setHours(0, 0, 0, 0);
  return start;
}

async function runWeeklyRewards() {
  const weekStart = getWeekStart();

  const rankings = await prisma.userRanking.findMany({
    where: { season: CURRENT_SEASON }
  });

  let granted = 0;
  let skipped = 0;

  for (const ranking of rankings) {
    const weekly = WEEKLY_REWARDS[ranking.rank];
    if (!weekly) continue;

    const role = ranking.role.toLowerCase();
    const benefits = weekly[role] || [];

    for (const { code, quantity } of benefits) {
      const alreadyGranted = await prisma.benefitWallet.count({
        where: {
          userId: ranking.userId,
          code,
          source: "WEEKLY",
          createdAt: { gte: weekStart }
        }
      });

      if (alreadyGranted >= quantity) {
        skipped += quantity;
        continue;
      }

      for (let i = alreadyGranted; i < quantity; i++) {
        await grantBenefit({
          userId: ranking.userId,
          code,
          role: ranking.role,
          source: "WEEKLY"
        });

        await prisma.ledger.create({
          data: {
            userId: ranking.userId,
            points: 0,
            reason: `WEEKLY_${code}`
          }
        });

        granted++;
      }
    }
  }

  console.log(
    `Rotina semanal concluída: ${granted} benefícios concedidos, ${skipped} já estavam concedidos nesta semana.`
  );
}

runWeeklyRewards()
  .catch((error) => {
    console.error("ERRO ROTINA SEMANAL:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });