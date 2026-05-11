import { createReview } from "../services/review.service.js";

export async function createReviewController(req, res) {
  try {
    const { productId, userId, rating, comment } = req.body;

    const review = await createReview({
      productId,
      userId,
      rating,
      comment,
    });

    res.status(201).json({
      success: true,
      review,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
}