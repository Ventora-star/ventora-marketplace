import prisma from "../lib/prisma.js";

export async function createProduct(data) {

  try {

    const {
      name,
      description,
      price,
      stock,
      category,
      tags,
      vendorProfileId
    } = data;

    if (
      !name ||
      !price ||
      !stock ||
      !category ||
      !vendorProfileId
    ) {
      throw new Error(
        "Dados obrigatórios faltando"
      );
    }

    const product =
      await prisma.product.create({

        data: {

          name,
          description,
          price,
          stock,
          category,

          tags: tags || [],

          vendorProfile: {
            connect: {
              id: vendorProfileId
            }
          }

        }

      });

    return product;

  } catch (error) {

    console.error(
      "Erro ao criar produto:",
      error
    );

    throw error;

  }

}

export async function getAllProducts() {

  try {

    return await prisma.product.findMany({

      include: {
        vendorProfile: true,
        reviews: true
      }

    });

  } catch (error) {

    console.error(
      "Erro ao buscar produtos:",
      error
    );

    throw error;

  }

}

export async function updateProduct(
  id,
  data
) {

  try {

    const product =
      await prisma.product.update({

        where: {
          id
        },

        data

      });

    return product;

  } catch (error) {

    console.error(
      "Erro ao atualizar produto:",
      error
    );

    throw error;

  }

}