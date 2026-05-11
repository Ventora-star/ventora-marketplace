import { createFlashSale } from "../services/flashSale.service.js";

export async function createFlashSaleHandler(req, res) {
  try {
    const flashSale = await createFlashSale(req.body);

    return res.status(201).json(flashSale);
  } catch (error) {
    return res.status(400).json({
      error: error.message
    });
  }
}
