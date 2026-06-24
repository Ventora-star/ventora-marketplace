import recommendationService
from "./recommendation.service.js";

async function getRecommendations(
  req,
  res
) {

  try {

    const products =
      await recommendationService
        .getRecommendations(
          req.params.userId
        );

    res.json(products);

  } catch (error) {

    console.error(
      "ERRO RECOMMENDATION:",
      error
    );

    res.status(500).json({

      message:
        error.message

    });

  }

}

export default {
  getRecommendations
};