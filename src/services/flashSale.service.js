import prisma from "../lib/prisma.js";

export async function createFlashSale(data) {
  const { productId, discount } = data;

  // 🔎 Busca produto
  const product = await prisma.product.findUnique({
    where: { id: productId }
  });

  if (!product) {
    throw new Error("Produto não encontrado");
  }

    // 💰 Calcula preço original
  const originalPrice = product.price;

  // ✅ Aprovação automática com regras reais (definidas pelo Nicolas em 28/12):
  // - desconto de pelo menos 20% sobre o preço cadastrado do produto
  // - produto já cadastrado (verificado acima)
  // - 4 horas fixas por card, contando a partir da entrada
  const now = new Date();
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
