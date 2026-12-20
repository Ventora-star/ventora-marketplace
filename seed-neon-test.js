// Seed de teste para a Neon — Ventora Marketplace
// RODAR SOMENTE DEPOIS de `npx prisma migrate deploy` confirmar 0 pendentes.
// Uso: node seed-neon-test.js
// É idempotente: pode rodar de novo sem duplicar (upsert por id).
import prisma from "./src/lib/prisma.js";

const USER_ID = "e4caf553-e6fd-49da-9ebe-2c0fe6455264"; // mesmo id fixo do RecommendationsSection.jsx
const VENDOR_ID = "vendor-teste-001";

const PRODUCTS = [
  {
    id: "prod-fone-001",
    name: "Fone de Ouvido Bluetooth Noise Cancelling",
        description: "Fone Bluetooth com cancelamento de ruído, bateria de 30h.",
    image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop",
    price: 439.92,
    stock: 20,
    category: "Áudio",
    tags: ["audio", "fone", "bluetooth"],
    isHero: true,
    isFeatured: true,
    views: 120,
    favorites: 25,
    cartAdds: 18,
    sales: 12,
  },
  {
    id: "prod-mouse-001",
    name: "Mouse Gamer Pro",
        description: "Mouse gamer 16000 DPI, 8 botões programáveis.",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop",
    price: 129.0,
    stock: 50,
    category: "Gamer",
    tags: ["gamer", "mouse", "perifericos"],
    views: 80,
    favorites: 10,
    cartAdds: 8,
    sales: 5,
  },
  {
    id: "prod-notebook-001",
    name: "Notebook Gamer RTX",
        description: "Notebook gamer com placa RTX, 16GB RAM, SSD 1TB.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop",
    price: 5499.0,
    stock: 10,
    category: "Informática",
    tags: ["notebook", "gamer", "rtx"],
    isFeatured: true,
    views: 200,
    favorites: 30,
    cartAdds: 20,
    sales: 15,
  },
  {
    id: "prod-smartwatch-001",
    name: "Smartwatch Ultra",
        description: "Smartwatch com GPS, monitor cardíaco e bateria de 10 dias.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    price: 299.0,
    stock: 30,
    category: "Wearables",
    tags: ["smartwatch", "wearable", "fitness"],
    views: 40,
    favorites: 5,
    cartAdds: 3,
    sales: 2,
  },
];

async function main() {
  const user = await prisma.user.upsert({
    where: { id: USER_ID },
    update: {},
    create: { id: USER_ID, email: "teste@ventora.dev", name: "Usuário Teste" },
  });
  console.log("Usuário:", user.id, user.email);

  const vendor = await prisma.vendorProfile.upsert({
    where: { id: VENDOR_ID },
    update: {},
    create: { id: VENDOR_ID, userId: USER_ID, storeName: "Loja Teste Ventora" },
  });
  console.log("Vendedor:", vendor.id, vendor.storeName);

  for (const p of PRODUCTS) {
    const { id, ...data } = p;
    await prisma.product.upsert({
      where: { id },
      update: { ...data, vendorProfileId: VENDOR_ID },
      create: { id, ...data, vendorProfileId: VENDOR_ID },
    });
       console.log("Produto:", p.name);
  }

    // Flash Sale real do fone — 20% OFF, preço original R$ 549,90, válido 18/12–25/12
  // approved: true porque o getHeroProduct só conta FlashSale aprovado e dentro da vigência
  await prisma.flashSale.upsert({
    where: { id: "flash-fone-001" },
    update: {
      discount: 20,
      originalPrice: 549.9,
      startAt: new Date("2026-12-18T00:00:00-03:00"),
      endAt: new Date("2026-12-25T23:59:59-03:00"),
      approved: true,
    },
    create: {
      id: "flash-fone-001",
      productId: "prod-fone-001",
      discount: 20,
      originalPrice: 549.9,
      startAt: new Date("2026-12-18T00:00:00-03:00"),
      endAt: new Date("2026-12-25T23:59:59-03:00"),
      approved: true,
    },
  });
  console.log("Flash Sale: fone 20% OFF (R$ 549,90 → R$ 439,92) até 25/12");

  // Rules da Cartilha — só as que o motor de eventos consegue aplicar hoje
  await prisma.rule.upsert({
    where: { id: "rule-purchase-001" },
    update: { points: 15, active: true },
    create: { id: "rule-purchase-001", name: "Compra concluída", type: "PURCHASE", action: "ADD_POINTS", points: 15, active: true },
  });
  await prisma.rule.upsert({
    where: { id: "rule-review-001" },
    update: { points: 10, active: true },
    create: { id: "rule-review-001", name: "Avaliação de produto", type: "REVIEW", action: "ADD_POINTS", points: 10, active: true },
  });
  console.log("Rules: PURCHASE +15, REVIEW +10");

  // Eventos para alimentar a Inteligência Ventora (sem passar pelo
  // event.service, para não disparar gamificação/cooldown de compra).
  await prisma.userEvent.deleteMany({ where: { userId: USER_ID } });
  await prisma.userEvent.createMany({
    data: [
      { userId: USER_ID, productId: "prod-fone-001", type: "FAVORITE" },
      { userId: USER_ID, productId: "prod-mouse-001", type: "ADD_TO_CART" },
      { userId: USER_ID, productId: "prod-notebook-001", type: "VIEW_DESCRIPTION" },
      { userId: USER_ID, productId: "prod-notebook-001", type: "VIEW_END", duration: 120 },
      { userId: USER_ID, productId: "prod-smartwatch-001", type: "VIEW_REVIEWS" },
    ],
  });
  console.log("Eventos criados: 5");

  const counts = {
    users: await prisma.user.count(),
    products: await prisma.product.count(),
    events: await prisma.userEvent.count(),
  };
  console.log("Contagem final:", counts);
}

main()
  .catch((e) => {
    console.error("ERRO SEED:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
