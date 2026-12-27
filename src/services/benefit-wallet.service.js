import prisma from "../lib/prisma.js";
import { CURRENT_SEASON } from "../config/season.js";

/*
|--------------------------------------------------------------------------
| BENEFÍCIOS SEMANAIS — vencem no fim da semana (domingo, 23:59)
|--------------------------------------------------------------------------
*/
const WEEKLY_CODES = new Set([
  "1_flash_sale",
  "2_flash_sale",
  "3_flash_sale",
  "4_flash_sale",
  "cupom_5_semanal"
]);

/*
|--------------------------------------------------------------------------
| CALCULAR VENCIMENTO DE UM BENEFÍCIO
|--------------------------------------------------------------------------
| null = sem vencimento por data (troféu) ou vence no fim da temporada
| (frete, cupons e taxa 0% — a finalização da temporada marca como vencido)
|--------------------------------------------------------------------------
*/
export function getBenefitExpiry(code) {
  const now = new Date();

  if (WEEKLY_CODES.has(code)) {
    const endOfWeek = new Date(now);
    const daysToSunday = 7 - now.getDay();
    endOfWeek.setDate(now.getDate() + daysToSunday);
    endOfWeek.setHours(23, 59, 59, 999);
    return endOfWeek;
  }

  if (code === "1_flash_sale_extra_4d") {
    return new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000);
  }

  if (code === "1_venda_mes") {
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    endOfMonth.setHours(23, 59, 59, 999);
    return endOfMonth;
  }

  return null;
}

/*
|--------------------------------------------------------------------------
| CONCEDER UM BENEFÍCIO — cria a entrada na carteira
|--------------------------------------------------------------------------
*/
export async function grantBenefit({ userId, code, role, source }) {
  const isTrophy = code === "trofeu";
  const isBrinde = code === "brinde_ventora";
  const needsShipment = isTrophy || isBrinde;

  const benefit = await prisma.benefitWallet.create({
    data: {
      userId,
      code,
      role,
      quantity: 1,
      used: 0,
      source,
      season: CURRENT_SEASON,
      expiresAt: getBenefitExpiry(code),
      status: needsShipment ? "AWAITING_SHIPMENT" : "ACTIVE"
    }
  });

  if (isTrophy) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    console.log(
      `🏆 TROFÉU: ${user?.name || userId} (${user?.email || "sem e-mail"}) chegou a Ventora Supremo — enviar troféu físico.`
    );
  }

  if (isBrinde) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    console.log(
      `🎁 BRINDE: ${user?.name || userId} (${user?.email || "sem e-mail"}) chegou a Mestre Ventora 1 — enviar brinde físico.`
    );
  }

  return benefit;
}

/*
|--------------------------------------------------------------------------
| SALDO DA CARTEIRA — benefícios ativos e aguardando envio
|--------------------------------------------------------------------------
*/
export async function getUserWallet(userId) {
  return await prisma.benefitWallet.findMany({
    where: {
      userId,
      status: { in: ["ACTIVE", "AWAITING_SHIPMENT"] }
    },
    orderBy: { createdAt: "desc" }
  });
}

/*
|--------------------------------------------------------------------------
| CONSUMIR UM BENEFÍCIO — marca 1 unidade como usada
|--------------------------------------------------------------------------
*/
export async function consumeBenefit({ userId, code }) {
  const benefit = await prisma.benefitWallet.findFirst({
    where: {
      userId,
      code,
      status: "ACTIVE",
      used: { lt: 1 }
    },
    orderBy: { createdAt: "asc" }
  });

  if (!benefit) return null;

  return await prisma.benefitWallet.update({
    where: { id: benefit.id },
    data: {
      used: benefit.used + 1,
      status: "USED"
    }
  });
}