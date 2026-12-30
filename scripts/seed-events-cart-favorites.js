// scripts/seed-events-cart-favorites.js — cria eventos de carrinho e favoritos
// para o usuário de teste da home, via POST /events (o fluxo real: cria o
// evento, soma as métricas do produto e aplica as regras).
// Uso: node scripts/seed-events-cart-favorites.js (com o backend rodando)
// Depois: GET /cart/:userId volta 5 itens, GET /favorites/:userId volta 4,
// e as seções "Itens do seu carrinho" e "Seus favoritos" aparecem na home.
const API = "http://localhost:3000";
const USER_ID = "e4caf553-e6fd-49da-9ebe-2c0fe6455264";

const CART = [
  "product-teste-05", // iPad Pro M2 11
  "product-teste-06", // Monitor Gamer 34
  "product-teste-07", // Headset Wireless
  "product-teste-10", // SSD NVMe 1TB
  "product-teste-14" // Microfone RGB
];

const FAVORITES = [
  "product-teste-05", // iPad Pro M2 11 (também no carrinho)
  "product-teste-08", // Mesa Gamer Premium
  "product-teste-09", // Cadeira Gamer Elite
  "product-teste-17" // Câmera Mirrorless 4K
];

async function postEvent(productId, type) {
  const res = await fetch(`${API}/events`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: USER_ID, productId, type })
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${type} ${productId} -> ${res.status} ${text}`);
  }

  console.log(`${type}: ${productId}`);
}

async function main() {
  for (const productId of CART) {
    await postEvent(productId, "ADD_TO_CART");
  }

  for (const productId of FAVORITES) {
    await postEvent(productId, "FAVORITE");
  }

  console.log(`\nPronto: ${CART.length} itens no carrinho, ${FAVORITES.length} favoritos.`);
  console.log(`Confira em ${API}/cart/${USER_ID} e ${API}/favorites/${USER_ID}`);
}

main().catch((error) => {
  console.error("ERRO SEED EVENTOS:", error.message);
  process.exit(1);
});
