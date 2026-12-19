import prisma from "../lib/prisma.js";

const INTEREST_POINTS = {

  FAVORITE: 40,
  ADD_TO_CART: 60,

  VIEW_DESCRIPTION: 15,
  VIEW_REVIEWS: 15,
  VIEW_QUESTIONS: 10,
  VIEW_IMAGES: 10,

  PURCHASE: 150,

  VIEW_START: 2,
  VIEW_END: 5

};

const HERO_TTL_MS = 72 * 60 * 60 * 1000;
const HERO_CACHE = { product: null, flashSale: null, selectedAt: null };

async function getUserInterests(userId) {

  const events =
    await prisma.userEvent.findMany({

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

    if (!event.productId) {
      continue;
    }

    if (!scores[event.productId]) {
      scores[event.productId] = 0;
    }

    if (INTEREST_POINTS[event.type]) {
      scores[event.productId] +=
        INTEREST_POINTS[event.type];
    }
    

    if (
      event.type === "VIEW_END"
    ) {

      if (
        event.duration >= 30
      ) {
        scores[event.productId] += 15;
      }

      if (
        event.duration >= 90
      ) {
        scores[event.productId] += 50;
      }

      if (
        event.duration >= 180
      ) {
        scores[event.productId] += 100;
      }

    }

  }

  return scores;

}

async function getRecommendations(
  userId
) {

  const scores =
    await getUserInterests(
      userId
    );

  const topProducts =
    Object.entries(scores)
      .sort(
        (a, b) =>
          b[1] - a[1]
      )
      .slice(0, 5);

  if (
    topProducts.length === 0
  ) {
    return [];
  }

  const productIds =
    topProducts.map(
      ([id]) => id
    );

  const products =
    await prisma.product.findMany({

      where: {
        id: {
          in: productIds
        }
      }

    });

  const tags = [

    ...new Set(

      products.flatMap(
        product =>
          product.tags || []
      )

    )

  ];

  const recommendations =
await prisma.product.findMany({

where: {

OR: [

{
tags: {
hasSome: tags
}
},

{
category:
products[0]?.category
}

],

id: {
notIn:
productIds
}

}

});

  const scoredProducts =
    recommendations.map(
      product => {

        let score = 0;

        for (
          const tag of (
            product.tags || []
          )
        ) {

          if (
            tags.includes(tag)
          ) {
            score += 10;
          }

        }

        score +=
product.views *
0.2;

score +=
product.favorites *
2;

score +=
product.cartAdds *
4;

score +=
product.sales *
8;

// bônus categoria
if (
product.category ===
products[0]?.category
) {

score += 20;

}

        let badge = "recommended";

// 🔥 EM ALTA
const trendingScore =
(product.views * 0.1)
+
(product.favorites * 3)
+
(product.cartAdds * 5)
+
(product.sales * 10);

// ✨ ESCOLHA VENTORA
const ventoraScore =
(product.sales * 8)
+
(product.favorites * 6)
+
(product.views * 0.05)
+
(product.stock * 0.02);

// prioridade:
// escolha ventora > em alta > pra você

if (ventoraScore >= 120) {

badge = "ventora";

}

else if (trendingScore >= 50) {

badge = "hot";

}

return {

...product,

recommendationScore: score,

badge,

reason:
badge === "ventora"
? "Comparado pela Inteligência Ventora como excelente custo-benefício"

: badge === "hot"
? "Produto em alta baseado em interesse da comunidade"

: "Selecionado para você com base no seu comportamento"

};

      }

    );

    const uniqueProducts =
Array.from(

new Map(

scoredProducts.map(
product => [

product.name
.trim()
.toLowerCase(),

product

]

)

).values()

);

  return uniqueProducts
.sort(
(a,b)=>

b.recommendationScore -
a.recommendationScore
)

.slice(0,15);

}

async function getHeroProduct() {
  const now = new Date();

  if (HERO_CACHE.product && HERO_CACHE.selectedAt && now - HERO_CACHE.selectedAt < HERO_TTL_MS) {
    return { hero: HERO_CACHE.product, flashSale: HERO_CACHE.flashSale };
  }

  const products = await prisma.product.findMany({
    where: { OR: [{ sales: { gt: 0 } }, { views: { gte: 10 } }] },
  });

  if (products.length === 0) return { hero: null, flashSale: null };

  const flashSales = await prisma.flashSale.findMany({
    where: {
      productId: { in: products.map((p) => p.id) },
      approved: true,
      startAt: { lte: now },
      endAt: { gte: now },
    },
  });

  const flashByProduct = new Map(flashSales.map((f) => [f.productId, f]));

  const scored = products.map((product) => {
    const flashSale = flashByProduct.get(product.id) || null;
    const discount = flashSale ? flashSale.discount : 0;
    const heroScore = product.sales * 10 + product.favorites * 6 + product.cartAdds * 5 + product.views * 0.1 + discount * 2;
    return { ...product, heroScore, flashSale };
  });

  scored.sort((a, b) => b.heroScore - a.heroScore);

  const top = scored[0];
  HERO_CACHE.product = top;
  HERO_CACHE.flashSale = top.flashSale;
  HERO_CACHE.selectedAt = now;

  return { hero: top, flashSale: top.flashSale };
}

export default {

  getUserInterests,
  getRecommendations,
  getHeroProduct

};