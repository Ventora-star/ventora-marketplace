import prisma from "../lib/prisma.js";
import { CURRENT_SEASON } from "../config/season.js";

const FLASH_SALE_COUPON_CODES = [
  "1_flash_sale",
  "2_flash_sale",
  "3_flash_sale",
  "4_flash_sale",
  "1_flash_sale_extra_4d",
];

export async function createFlashSale(data) {
  const { productId, discount, userId } = data;

  if (!userId) {
    throw new Error("Vendedor não informado");
  }

  // 🔎 Busca produto
  const product = await prisma.product.findUnique({
    where: { id: productId },
    include: { vendorProfile: true },
  });

  if (!product) {
    throw new Error("Produto não encontrado");
  }

  if (!product.vendorProfile || product.vendorProfile.userId !== userId) {
    throw new Error("O produto não pertence a este vendedor");
  }

  // 🎟️ Consome 1 cupom de FlashSale da carteira (o que vence primeiro)
  const now = new Date();
  const coupon = await prisma.benefitWallet.findFirst({
    where: {
      userId,
      code: { in: FLASH_SALE_COUPON_CODES },
      status: "ACTIVE",
      season: CURRENT_SEASON,
      OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
    },
    orderBy: { expiresAt: "asc" },
  });

  if (!coupon) {
    throw new Error("Sem cupom de FlashSale disponível na carteira");
  }

  await prisma.benefitWallet.update({
    where: { id: coupon.id },
    data: { used: 1, status: "USED" },
  });

    // 💰 Calcula preço original
  const originalPrice = product.price;

  // ✅ Aprovação automática com regras reais (definidas pelo Nicolas em 28/12):
  // - desconto de pelo menos 20% sobre o preço cadastrado do produto
  // - produto já cadastrado (verificado acima)
  // - 4 horas fixas por card, contando a partir da entrada
    const approved = discount >= 20;

  return prisma.flashSale.create({
    data: {
      productId,
      discount,
      originalPrice,
      startAt: now,
      endAt: new Date(now.getTime() + 4 * 60 * 60 * 1000),
      approved,
      analyzed: true,
      score: approved ? 0.9 : 0.2
    }
  });
}
export async function getActiveFlashSales() {
  const now = new Date();

  const flashSales = await prisma.flashSale.findMany({
    where: {
      approved: true,
      startAt: { lte: now },
      endAt: { gte: now },
    },
    include: { product: true },
    orderBy: { endAt: "asc" },
  });

  return flashSales.map((f) => ({
    id: f.id,
    productId: f.productId,
    name: f.product.name,
    image: f.product.image,
    discount: f.discount,
    originalPrice: f.originalPrice,
    finalPrice: f.originalPrice * (1 - f.discount / 100),
    startAt: f.startAt,
    endAt: f.endAt,
  }));
}

export async function getFlashSaleCoupons(userId) {
  const now = new Date();

  return await prisma.benefitWallet.findMany({
    where: {
      userId,
      code: { in: FLASH_SALE_COUPON_CODES },
      status: "ACTIVE",
      season: CURRENT_SEASON,
      OR: [{ expiresAt: null }, { expiresAt: { gt: now } }],
    },
    orderBy: { expiresAt: "asc" },
  });
}