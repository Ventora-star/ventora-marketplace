import prisma from "../lib/prisma.js";

const INTEREST_POINTS = {
  FAVORITE: 30,
  ADD_TO_CART: 40,
  VIEW_DESCRIPTION: 15,
  VIEW_REVIEWS: 15,
  VIEW_QUESTIONS: 15,
  VIEW_IMAGES: 10
};

async function getUserInterests(userId) {

  const events = await prisma.userEvent.findMany({

    where: {
      userId,
      productId: {
        not: null
      }
    },

    select: {
      productId: true,
      type: true,
      duration: true
    }

  });

  const scores = {};

  for (const event of events) {

    if (!event.productId) continue;

    if (!scores[event.productId]) {
      scores[event.productId] = 0;
    }

    if (INTEREST_POINTS[event.type]) {
      scores[event.productId] +=
        INTEREST_POINTS[event.type];
    }

    // bônus por tempo de visualização
    if (
      event.type === "VIEW_END" &&
      event.duration >= 90
    ) {
      scores[event.productId] += 50;
    }

  }

  return scores;

}

export default {
  getUserInterests,
  getRecommendations
};

async function getRecommendations(userId) {

  const scores = await getUserInterests(userId);

  const topProducts = Object.entries(scores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  if (topProducts.length === 0) {
    return [];
  }

  const productIds = topProducts.map(
    ([productId]) => productId
  );

  const products = await prisma.product.findMany({

    where: {
      id: {
        in: productIds
      }
    }

  });

  const tags = [

  ...new Set(

    products.flatMap(
      product => product.tags || []
    )

  )

];

const recommendations =
  await prisma.product.findMany({

    where: {

      tags: {
        hasSome: tags
      },

      id: {
        notIn: productIds
      }

    }

  });


const scoredProducts =
  recommendations.map(product => {

    let score = 0;

    for (const tag of product.tags || []) {

      if (tags.includes(tag)) {
        score += 10;
      }

    }

    score += product.views * 0.05;
    score += product.favorites * 0.5;
    score += product.cartAdds * 1;
    score += product.sales * 2;

    return {
      ...product,
      recommendationScore: score
    };

  });

  return scoredProducts
  .sort(
    (a, b) =>
      b.recommendationScore -
      a.recommendationScore
  )
  .slice(0, 15);

}