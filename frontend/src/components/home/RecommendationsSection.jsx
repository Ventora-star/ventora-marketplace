import { useEffect, useState } from "react";

const MOCK_RECOMMENDATIONS = [
  {
    id: 1,
    name: "iPad Pro M2 11",
    price: "6199",
    oldPrice: "7045",
    discount: "12",
    installments: "10x de R$ 619,90 sem juros",
    freeShipping: true,
    badge: "ventora",
    reason: "Você demonstrou interesse em tablets premium",
    image:
      "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 2,
    name: "Monitor Gamer 34",
    price: "2450",
    installments: "10x de R$ 245 sem juros",
    freeShipping: true,
    badge: "hot",
    reason: "Produto em alta na sua região",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 3,
    name: "Mouse Gamer Pro",
    price: "129",
    oldPrice: "199",
    discount: "35",
    badge: "recommended",
    reason: "Semelhante aos produtos que você favoritou",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 4,
    name: "Headset Wireless",
    price: "179",
    oldPrice: "299",
    discount: "40",
    installments: "5x de R$ 35,80",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 5,
    name: "Notebook Gamer RTX",
    price: "5499",
    oldPrice: "6299",
    discount: "13",
    installments: "12x de R$ 458,25",
    freeShipping: true,
    badge: "ventora",
    reason: "Você visita frequentemente produtos gamer",
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 6,
    name: "Smartwatch Ultra",
    price: "299",
    oldPrice: "499",
    discount: "40",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 7,
    name: "Mesa Gamer Premium",
    price: "799",
    installments: "10x de R$ 79,90",
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 8,
    name: "Cadeira Gamer Elite",
    price: "1299",
    oldPrice: "1699",
    discount: "24",
    freeShipping: true,
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 9,
    name: "SSD NVME 1TB",
    price: "349",
    oldPrice: "499",
    discount: "30",
    image:
      "https://images.unsplash.com/photo-1591799265444-d66432b91588?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 10,
    name: "Webcam Full HD",
    price: "149",
    oldPrice: "249",
    discount: "40",
    image:
      "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 11,
    name: "Controle Pro Wireless",
    price: "199",
    installments: "4x de R$ 49,75",
    image:
      "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 12,
    name: "Hub USB Premium",
    price: "79",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 13,
    name: "Microfone RGB",
    price: "289",
    oldPrice: "399",
    discount: "27",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 14,
    name: "Caixa de Som Pro",
    price: "229",
    oldPrice: "349",
    discount: "34",
    image:
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop"
  },

  {
    id: 15,
    name: "Mousepad RGB XL",
    price: "69",
    image:
      "https://images.unsplash.com/photo-1616628182509-6c6f38f6e4d2?q=80&w=1200&auto=format&fit=crop"
  }
];

export default function RecommendationsSection() {

const [recommendations, setRecommendations] =
useState([]);

// Limite de linhas: 4 no desktop, 3 no mobile (sem rolagem)
// Grade: 2 colunas no mobile, 3 no md, 4 no lg, 5 no xl
function getRowLimit() {
  const width = window.innerWidth;
  if (width >= 1280) return 20;
  if (width >= 1024) return 16;
  if (width >= 768) return 9;
  return 6;
}

const [rowLimit, setRowLimit] = useState(getRowLimit());

useEffect(() => {
  const onResize = () => setRowLimit(getRowLimit());
  window.addEventListener("resize", onResize);
  return () => window.removeEventListener("resize", onResize);
}, []);

useEffect(() => {

async function loadRecommendations() {

try {

const userId =
"e4caf553-e6fd-49da-9ebe-2c0fe6455264";

const response =
await fetch(
`http://localhost:3000/home/${userId}`
);

const data =
await response.json();

setRecommendations([

  ...(data.recommended || []),

  ...(data.trending || []),

  ...(data.newProducts || [])

]);

} catch (error) {

console.error(
"Erro carregando recomendações",
error
);

setRecommendations(
MOCK_RECOMMENDATIONS
);

}

}

loadRecommendations();

}, []);

  return (
    <section className="mt-12">

      <div className="px-4 flex items-center justify-between mb-6">

        <div>
          <span className="text-zinc-500 text-sm">
            INTELIGÊNCIA VENTORA
          </span>

                    <h2 className="text-3xl font-black mt-1">
            Escolhas Ventora
          </h2>
        </div>

      </div>

      <div
  className="
    px-4
    grid
    grid-cols-2
    md:grid-cols-3
    lg:grid-cols-4
    xl:grid-cols-5
    gap-5
  "
>

               {recommendations.slice(0, rowLimit).map((product) => (

                    <div
            key={product.id}
            className="relative z-0 hover:z-30 bg-white rounded-[28px] overflow-visible border border-zinc-200 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all"
          >

            {product.discount && (
              <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
                {product.discount}% OFF
              </div>
            )}

            {product.badge === "hot" && (
              <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs font-bold">
                🔥 Em Alta
              </div>
            )}

            {product.badge === "ventora" && (
              <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold">
                ✨ Escolha Ventora
              </div>
            )}

            {product.badge === "recommended" && (
              <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
                ❤️ Para Você
              </div>
            )}

            <div
className="
h-44
overflow-hidden
rounded-t-[28px]
bg-zinc-100
"
>
              <img
                src={
product.image ||
"https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop"
}
                alt={product.name || "Produto"}

                className="w-full h-full object-cover hover:scale-105 transition duration-500"
              />
            </div>

            <div className="p-4">

              <h3 className="font-semibold text-zinc-800 leading-tight min-h-[44px]">
                {product.name}
              </h3>

              <div
className="
mt-2
group
relative
flex
items-center
gap-2
text-xs
text-zinc-500
"
>

<button
className="
w-4
h-4
rounded-full
bg-zinc-100
hover:bg-zinc-200
transition
flex
items-center
justify-center
font-bold
text-[10px]
"
>

i

</button>

<span>
  {product.badge === "recommended" && "Para você"}
  {product.badge === "hot" && "Em alta"}
  {product.badge === "ventora" && "Escolha Ventora"}
</span>

<div
className="
absolute
left-0
top-7
z-50

w-[320px]

opacity-0
group-hover:opacity-100

pointer-events-none

transition-all
duration-300

translate-y-2
group-hover:translate-y-0

bg-zinc-900
text-white

rounded-2xl

p-4

shadow-2xl
"
>

<div
className="
font-semibold
mb-2
"
>

✨ Inteligência Ventora

</div>

<p className="text-zinc-300 leading-5">

{product.badge === "recommended" && (
<>
Selecionamos este item com base no seu comportamento, pesquisas, favoritos e interesses dentro da Ventora.
</>
)}

{product.badge === "hot" && (
<>
Este produto está entre os mais populares da Ventora considerando visualizações, favoritos, carrinhos e compras recentes.
</>
)}

{product.badge === "ventora" && (
<>
A Inteligência Ventora comparou este produto com alternativas semelhantes e concluiu que ele oferece excelente custo-benefício, qualidade e confiabilidade.
</>
)}

<br /><br />

<span className="text-white">
Com carinho, Ventora ❤️
</span>

</p>

</div>

</div>

              {product.oldPrice && (
                <div className="mt-3 text-zinc-400 text-sm line-through">
                  R$ {product.oldPrice}
                </div>
              )}

              <div className="flex items-start mt-1">

<span className="text-lg mr-1">
R$
</span>

<span className="text-3xl font-black">

{Math.floor(
Number(product.price || 0)
)}

</span>

<span
className="
text-sm
font-bold
translate-y-1
"
>

{String(
Number(product.price || 0)
.toFixed(2)
.split(".")[1]
)}

</span>

</div>

              {product.installments && (
                <div className="text-green-600 text-sm font-medium mt-1">
                  {product.installments}
                </div>
              )}

              <div className="flex flex-wrap gap-2 mt-3">

                {product.freeShipping && (
                  <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 text-[11px] font-bold">
                    Frete grátis
                  </span>
                )}

                <span className="px-2 py-1 rounded-full bg-zinc-100 text-zinc-600 text-[11px]">
                  Ventora IA
                </span>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}