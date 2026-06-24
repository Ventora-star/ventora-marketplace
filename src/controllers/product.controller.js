import {
  createProduct,
  getAllProducts,
  updateProduct
} from "../services/product.service.js";

export async function createProductController(
  req,
  res
) {

  try {

    const product =
      await createProduct(
        req.body
      );

    res
      .status(201)
      .json(product);

  } catch (error) {

    res
      .status(400)
      .json({
        error:
          error.message
      });

  }

}

export async function getAllProductsController(
  req,
  res
) {

  try {

    const products =
      await getAllProducts();

    res
      .status(200)
      .json(products);

  } catch (error) {

    res
      .status(500)
      .json({
        error:
          error.message
      });

  }

}

export async function update(
  req,
  res
) {

  try {

    const product =
      await updateProduct(
        req.params.id,
        req.body
      );

    res
      .status(200)
      .json(product);

  } catch (error) {

    res
      .status(500)
      .json({
        error:
          error.message
      });

  }

}