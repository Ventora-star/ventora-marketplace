const products = [
  {
    id: 1,
    name: "Headset Gamer Pro X",
    price: "179",
    oldPrice: "299",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop",
    time: "02:14:59"
  },

  {
    id: 2,
    name: "Smartwatch Ultra",
    price: "249",
    oldPrice: "399",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    time: "01:04:21"
  },

  {
    id: 3,
    name: "Mouse Gamer RGB",
    price: "89",
    oldPrice: "159",
    image:
      "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop",
    time: "00:44:02"
  },

  {
    id: 4,
    name: "Teclado Mecânico",
    price: "199",
    oldPrice: "349",
    image:
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop",
    time: "03:55:12"
  },

  {
  id: 5,
  name: "Caixa de Som JBL",
  price: "299",
  oldPrice: "499",
  image:
    "https://images.unsplash.com/photo-1589003077984-894e133dabab?q=80&w=1200&auto=format&fit=crop",
  time: "05:12:40"
}
];

export default function FlashSalesSection() {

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

      {/* GRID */}
      <div
  className="
    flex
    overflow-x-auto
    gap-4
    px-4
    pb-2

    lg:grid
    lg:grid-cols-5
    lg:overflow-visible
  "
>

        {products.map((product) => (

          <div
            key={product.id}
            className="
  relative
  min-w-[170px]
lg:min-w-0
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

              -40%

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

                ⏳ {product.time}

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

                <div className="
                  text-zinc-400
                  line-through
                  text-sm
                ">

                  R$ {product.oldPrice}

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