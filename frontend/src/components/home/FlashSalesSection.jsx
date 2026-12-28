import { useEffect, useState } from "react";

function countdown(endAt, now) {
  const diff = new Date(endAt) - now;
  if (diff <= 0) return "00:00:00";
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function FlashSalesSection() {

  const [products, setProducts] = useState([]);
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    async function loadFlashSales() {
      try {
        const response = await fetch(
          "http://localhost:3000/flash-sales/active"
        );
        const data = await response.json();
        setProducts(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Erro carregando ofertas relâmpago", error);
        setProducts([]);
      }
    }

    loadFlashSales();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (products.length === 0) return null;

  return (

    <section className="mt-10">

      {/* HEADER */}
      <div className="
        px-4
        flex
        items-center
        justify-between
        mb-5
      ">

        <div>

          <span className="text-zinc-500 text-sm">
            OFERTAS VIVAS
          </span>

          <h2 className="
            text-3xl
            font-black
            mt-1
          ">

            Ofertas Relâmpago ⚡

          </h2>

        </div>

        <button className="
          text-red-600
          font-semibold
          text-sm
        ">

          Ver tudo

        </button>

      </div>

            {/* LINHA ROLÁVEL */}
      <div
  className="
    flex
    overflow-x-auto
    gap-4
    px-4
    pb-2

    lg:grid
    lg:grid-flow-col
    lg:grid-rows-2
    lg:overflow-x-auto
  "
>

        {products.map((product) => (

          <div
            key={product.id}
                        className="
  relative
  min-w-[170px]
  bg-white
              rounded-[28px]
              overflow-hidden
              border
              border-zinc-200
              shadow-lg
            "
          >

            {/* DESCONTO */}
            <div className="
              absolute
              top-3
              left-3
              z-20
              px-3
              py-1
              rounded-full
              bg-green-500
              text-white
              text-xs
              font-bold
              shadow-lg
            ">

                            -{product.discount}%

            </div>

            {/* FAVORITO */}
            <button className="
              absolute
              top-3
              right-3
              z-20
              w-9
              h-9
              rounded-xl
              bg-white/80
              backdrop-blur-md
              flex
              items-center
              justify-center
              shadow-md
            ">

              ❤️

            </button>

            {/* IMAGEM */}
            <div className="
              h-40
              bg-zinc-100
              overflow-hidden
            ">

              <img
                src={product.image}
                alt={product.name}
                className="
                  w-full
                  h-full
                  object-cover
                  hover:scale-110
                  transition
                  duration-500
                "
              />

            </div>

            {/* INFO */}
            <div className="p-4">

              {/* TEMPO */}
              <div className="
                inline-flex
                items-center
                gap-2
                px-3
                py-1
                rounded-full
                bg-zinc-100
                text-xs
                font-semibold
                text-zinc-700
              ">

                                ⏳ {countdown(product.endAt, now)}

              </div>

              {/* NOME */}
              <h3 className="
                mt-3
                font-bold
                leading-tight
                text-sm
              ">

                {product.name}

              </h3>

              {/* PREÇO */}
              <div className="mt-3">

                <div className="flex items-start mt-1">

<span className="text-lg mr-1">
R$
</span>

<span className="text-3xl font-black">

{Math.floor(
Number(product.finalPrice || 0)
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
Number(product.finalPrice || 0)
.toFixed(2)
.split(".")[1]
)}

</span>

</div>

                <div className="
                  text-zinc-400
                  line-through
                  text-sm
                ">

                                    R$ {product.originalPrice}
                </div>

              </div>

              {/* BOTÃO */}
              <button className="
                mt-4
                w-full
                h-11
                rounded-2xl
                bg-zinc-950
                text-white
                text-sm
                font-bold
                hover:bg-red-600
                transition
              ">

                Comprar

              </button>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}