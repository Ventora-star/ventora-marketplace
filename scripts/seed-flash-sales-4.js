// scripts/seed-flash-sales-4.js — cria 1 FlashSale de 20% OFF para cada produto real
// Uso: node scripts/seed-flash-sales-4.js (com o backend rodando)
// Cada card nasce aprovado, com 4h a partir da criação.
const API = "http://localhost:3000";

async function main() {
  const res = await fetch(`${API}/products`);
  const products = await res.json();

  for (const product of products) {
    const r = await fetch(`${API}/flash-sales`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId: product.id, discount: 20 }),
    });
    const data = await r.json();
    console.log(`${product.name}: aprovado=${data.approved} — R$ ${data.originalPrice} → R$ ${(data.originalPrice * 0.8).toFixed(2)} — até ${data.endAt}`);
  }
}

main().catch((e) => { console.error("ERRO:", e); process.exit(1); });
