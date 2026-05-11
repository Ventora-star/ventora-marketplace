import prisma from "../lib/prisma.js";

export async function createUser({ email, name }) {
  try {
    if (!email) {
      throw new Error("Email é obrigatório");
    }

    const existing = await prisma.user.findUnique({
      where: { email }
    });

    if (existing) {
      return existing;
    }

    const user = await prisma.user.create({
      data: {
        email,
        name,
        roles: {
          create: {
            role: "CUSTOMER"
          }
        }
      }
    });

    return user;
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    throw error;
  }
}