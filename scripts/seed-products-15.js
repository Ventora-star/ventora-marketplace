// scripts/seed-products-15.js — cria 15 produtos reais de teste (Loja Teste Ventora)
// Uso: node scripts/seed-products-15.js (com o .env do projeto na raiz)
// Idempotente: pode rodar de novo — recria só os dados destes 15 ids.
// Depois: 19 produtos no total (4 antigos + 15 novos).
import prisma from "../src/lib/prisma.js";

const VENDOR_ID = "vendor-teste-001";

const PRODUCTS = [
  { id: "product-teste-05", name: "iPad Pro M2 11", description: "Tablet premium com chip M2 e tela Liquid Retina.", price: 6199, stock: 10, category: "Eletrônicos", image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-06", name: "Monitor Gamer 34", description: "Monitor ultrawide 34 polegadas para jogos.", price: 2450, stock: 15, category: "Games", image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-07", name: "Headset Wireless", description: "Headset sem fio com som estéreo e microfone.", price: 179, stock: 30, category: "Áudio", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-08", name: "Mesa Gamer Premium", description: "Mesa gamer com suporte para monitor e RGB.", price: 799, stock: 8, category: "Games", image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-09", name: "Cadeira Gamer Elite", description: "Cadeira gamer ergonômica com apoio lombar.", price: 1299, stock: 12, category: "Games", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-10", name: "SSD NVMe 1TB", description: "SSD NVMe de 1TB com alta velocidade de leitura.", price: 349, stock: 25, category: "Informática", image: "https://images.unsplash.com/photo-1591799265444-d66432b91588?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-11", name: "Webcam Full HD", description: "Webcam Full HD para chamadas e transmissões.", price: 149, stock: 20, category: "Informática", image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-12", name: "Controle Pro Wireless", description: "Controle sem fio de alta precisão para jogos.", price: 199, stock: 30, category: "Games", image: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-13", name: "Hub USB Premium", description: "Hub USB com 7 portas e carregamento rápido.", price: 79, stock: 40, category: "Acessórios", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-14", name: "Microfone RGB", description: "Microfone condensador RGB para gravações e lives.", price: 289, stock: 18, category: "Áudio", image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-15", name: "Caixa de Som Pro", description: "Caixa de som portátil com som potente e bateria longa.", price: 229, stock: 22, category: "Áudio", image: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-16", name: "Mousepad RGB XL", description: "Mousepad grande com iluminação RGB.", price: 69, stock: 50, category: "Acessórios", image: "https://images.unsplash.com/photo-1616628182509-6c6f38f6e4d2?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-17", name: "Câmera Mirrorless 4K", description: "Câmera mirrorless com gravação em 4K.", price: 2499, stock: 6, category: "Eletrônicos", image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-18", name: "Tênis Runner Pro", description: "Tênis de corrida com amortecimento responsivo.", price: 499, stock: 20, category: "Esporte", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=1200&auto=format&fit=crop", tags: [] },
  { id: "product-teste-19", name: "Fone de Ouvido Studio Pro", description: "Fone de ouvido studio com cancelamento de ruído.", price: 899, stock: 15, category: "Áudio", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop", tags: [] }
];

async function main() {
  for (const p of PRODUCTS) {
    await prisma.product.upsert({
      where: { id: p.id },
      update: {},
      create: { ...p, vendorProfileId: VENDOR_ID }
    });
    console.log(`Produto: ${p.name} (R$ ${p.price})`);
  }
  console.log(`\n${PRODUCTS.length} produtos criados. Total na loja: 19.`);
}

main()
  .catch((error) => {
    console.error("ERRO SEED PRODUTOS:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
