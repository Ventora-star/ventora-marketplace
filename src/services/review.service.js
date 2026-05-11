import prisma from "../lib/prisma.js";

const reviewService = {
  async createReview(data) {
    return await prisma.review.create({
      data: {
        userId: data.userId,
        productId: data.productId,
        rating: data.rating,
        comment: data.comment
      }
    });
  },

  async getReviewsByProduct(productId) {
    return await prisma.review.findMany({
      where: { productId }
    });
  }
};

export default reviewService;