import { createFlashSale, getActiveFlashSales, getFlashSaleCoupons } from "../services/flashSale.service.js";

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
export async function getActiveFlashSalesHandler(req, res) {
  try {
    const flashSales = await getActiveFlashSales();

    return res.json(flashSales);
  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}

export async function getFlashSaleCouponsHandler(req, res) {
  try {
    const coupons = await getFlashSaleCoupons(req.params.userId);

    return res.json(coupons);
  } catch (error) {
    return res.status(500).json({
      error: error.message
    });
  }
}