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

  // 🤖 Simulação de análise inteligente
  let approved = false;

  if (discount > 5 && discount <= 70) {
    approved = true;
  }

  return prisma.flashSale.create({
    data: {
      productId,
      discount,
      originalPrice,
      startAt: new Date(startAt),
      endAt: new Date(endAt),
      approved,
      analyzed: true,
      score: approved ? 0.9 : 0.2
    }
  });
}
