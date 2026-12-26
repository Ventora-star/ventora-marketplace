// Scripts/seed-test-users.js — 8 usuários de teste (4 vendedores, 4 clientes)
// Uso: node scripts/seed-test-users.js
// Não toca no usuário, produtos, regras e FlashSale que já existem.
// Idempotente: pode rodar de novo — recria só os dados destes 8 ids.
import prisma from "../src/lib/prisma.js";
import { getRankByPoints } from "../src/services/ranking.engine.js";
import { getRewards } from "../src/services/reward.engine.js";
import { grantBenefit } from "../src/services/benefit-wallet.service.js";

// Igual a CURRENT_SEASON em src/config/season.js.
// O default "BETA" do schema NÃO serve: a rotina semanal só lê BETA_SEASON_1.
const SEASON = "BETA_SEASON_1";

const TEST_USERS = [
  { id: "user-teste-01", name: "Usuário Teste 01", email: "teste-01@ventora.dev", roles: ["CUSTOMER", "VENDOR"], vendorId: "vendor-teste-01", storeName: "Loja Teste 01", purchases: 6, reviews: 0 },
  { id: "user-teste-02", name: "Usuário Teste 02", email: "teste-02@ventora.dev", roles: ["CUSTOMER", "VENDOR"], vendorId: "vendor-teste-02", storeName: "Loja Teste 02", purchases: 40, reviews: 5 },
  { id: "user-teste-03", name: "Usuário Teste 03", email: "teste-03@ventora.dev", roles: ["CUSTOMER", "VENDOR"], vendorId: "vendor-teste-03", storeName: "Loja Teste 03", purchases: 180, reviews: 0 },
  { id: "user-teste-04", name: "Usuário Teste 04", email: "teste-04@ventora.dev", roles: ["CUSTOMER", "VENDOR"], vendorId: "vendor-teste-04", storeName: "Loja Teste 04", purchases: 366, reviews: 1 },
  { id: "user-teste-05", name: "Usuário Teste 05", email: "teste-05@ventora.dev", roles: ["CUSTOMER"], purchases: 80, reviews: 10 },
  { id: "user-teste-06", name: "Usuário Teste 06", email: "teste-06@ventora.dev", roles: ["CUSTOMER"], purchases: 10, reviews: 10 },
  { id: "user-teste-07", name: "Usuário Teste 07", email: "teste-07@ventora.dev", roles: ["CUSTOMER"], purchases: 60, reviews: 20 },
  { id: "user-teste-08", name: "Usuário Teste 08", email: "teste-08@ventora.dev", roles: ["CUSTOMER"], purchases: 240, reviews: 10 },
];

async function main() {
  for (const u of TEST_USERS) {
    const points = u.purchases * 15 + u.reviews * 10;
    const rank = getRankByPoints(points);
    const isVendor = u.roles.includes("VENDOR");
    const role = isVendor ? "VENDOR" : "CUSTOMER";

    await prisma.user.upsert({
      where: { id: u.id },
      update: { name: u.name, email: u.email, roles: u.roles },
      create: { id: u.id, name: u.name, email: u.email, roles: u.roles },
    });

    if (isVendor) {
      await prisma.vendorProfile.upsert({
        where: { id: u.vendorId },
        update: {},
        create: { id: u.vendorId, userId: u.id, storeName: u.storeName },
      });
    }

    // Limpa só os dados destes 8 usuários, para re-rodar sem duplicar.
    await prisma.userEvent.deleteMany({ where: { userId: u.id } });
    await prisma.ledger.deleteMany({ where: { userId: u.id } });
    await prisma.benefitWallet.deleteMany({ where: { userId: u.id } });
    await prisma.userRanking.deleteMany({ where: { userId: u.id } });

    // Movimentações direto no banco, sem productId (não mexem no Hero).
    const events = [];
    for (let i = 0; i < u.purchases; i++) events.push({ userId: u.id, type: "PURCHASE" });
    for (let i = 0; i < u.reviews; i++) events.push({ userId: u.id, type: "REVIEW" });
    if (events.length) await prisma.userEvent.createMany({ data: events });

    // Ledger: uma linha por evento, igual ao que o event.service gravaria.
    const ledgerRows = [];
    for (let i = 0; i < u.purchases; i++) ledgerRows.push({ userId: u.id, points: 15, reason: "EVENT_PURCHASE" });
    for (let i = 0; i < u.reviews; i++) ledgerRows.push({ userId: u.id, points: 10, reason: "EVENT_REVIEW" });
    if (ledgerRows.length) await prisma.ledger.createMany({ data: ledgerRows });

    await prisma.userRanking.upsert({
      where: { userId_role: { userId: u.id, role } },
      update: { points, rank, season: SEASON },
      create: { userId: u.id, role, points, rank, season: SEASON },
    });

    // Recompensas da subida: só a patente de destino, como o processEvent faz.
    // O usuário 01 fica em Bronze 1 (sem subida), então não ganha recompensa.
    if (rank !== "BRONZE_1") {
      for (const reward of getRewards(rank, role.toLowerCase())) {
        await prisma.ledger.create({
          data: { userId: u.id, points: 0, reason: `REWARD_${reward}` },
        });
        await grantBenefit({ userId: u.id, code: reward, role, source: "RANK_UP" });
      }
    }

    console.log(`${u.id} — ${role.toLowerCase()} — ${points} pts — ${rank} — ${u.purchases} compras + ${u.reviews} avaliações`);
  }

  console.log("Usuários de teste: 8 criados.");
}

main()
  .catch((e) => {
    console.error("ERRO SEED USUÁRIOS:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });