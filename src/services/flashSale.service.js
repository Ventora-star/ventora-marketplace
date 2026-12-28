import prisma from "../lib/prisma.js";

export async function createFlashSale(data) {
  const { productId, discount, startAt, endAt } = data;

  // 🔎 Busca produto
  const product = await prisma.product.findUnique({
    where: { id: productId }
  });

  if (!product) {
    throw new Error("Produto não encontrado");
  }

  // 💰 Calcula preço original
  const originalPrice = product.price;

    // ⏳ Sem aprovação automática: o cupom autoriza o envio, não a aprovação.
  // Na fase de testes a aprovação é manual (approved fica false até aprovar).
  return prisma.flashSale.create({
    data: {
      productId,
      discount,
      originalPrice,
      startAt: new Date(startAt),
      endAt: new Date(endAt),
      approved: false,
      analyzed: false,
      score: null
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
