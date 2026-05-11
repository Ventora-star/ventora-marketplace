import prisma from "../lib/prisma.js";

export async function becomeVendor(userId, storeName) {
  // verifica se já é vendedor
  const existing = await prisma.vendorProfile.findUnique({
    where: { userId }
  });

  if (existing) {
    throw new Error("Usuário já é vendedor");
  }

  const vendor = await prisma.vendorProfile.create({
    data: {
      userId,
      storeName
    }
  });

  // opcional: adicionar role
  await prisma.userRole.create({
    data: {
      userId,
      role: "VENDOR"
    }
  });

  return vendor;
}