const categories = [
  {
    icon: "🎧",
    name: "Tecnologia"
  },
  {
    icon: "👕",
    name: "Moda"
  },
  {
    icon: "🎮",
    name: "Games"
  },
  {
    icon: "🏋️",
    name: "Fitness"
  },
  {
    icon: "🏠",
    name: "Casa"
  },
  {
    icon: "⌚",
    name: "Acessórios"
  }
];

export default function CategoriesSection() {

  return (

    <section className="mt-8">

      {/* HEADER */}
      <div className="
        px-4
        flex
        items-center
        justify-between
        mb-4
      ">

        <div>

          <span className="text-zinc-500 text-sm">
            EXPLORAR
          </span>

          <h2 className="
            text-2xl
            font-black
            mt-1
          ">

            Categorias

          </h2>

        </div>

        <button className="
          text-red-600
          font-semibold
          text-sm
        ">

          Ver todas

        </button>

      </div>

      {/* SCROLL */}
      <div className="
        flex
        gap-4
        overflow-x-auto
        px-4
        pb-2
        scrollbar-hide
      ">

        {categories.map((category) => (

          <button
            key={category.name}
            className="
              min-w-[110px]
              bg-white
              border
              border-zinc-200
              rounded-3xl
              p-4
              shadow-md
              hover:scale-105
              transition
              flex
              flex-col
              items-center
              justify-center
            "
          >

            <div className="
              w-14
              h-14
              rounded-2xl
              bg-gradient-to-br
              from-red-50
              to-red-100
              flex
              items-center
              justify-center
              text-2xl
            ">

              {category.icon}

            </div>

            <span className="
              mt-3
              text-sm
              font-semibold
              text-zinc-800
            ">

              {category.name}

            </span>

          </button>

        ))}

      </div>

    </section>

  );

}