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
