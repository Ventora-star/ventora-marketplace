import {
  Smartphone,
  Shirt,
  Home,
  Gamepad2,
  Dumbbell,
  BadgePercent,
  Ticket,
  TrendingUp,
  Store,
  Truck
} from "lucide-react";

const categories = [
  { icon: Smartphone, name: "Tech" },
  { icon: Shirt, name: "Moda" },
  { icon: Home, name: "Casa" },
  { icon: Gamepad2, name: "Games" },
  { icon: Dumbbell, name: "Esportes" },

  { icon: BadgePercent, name: "Ofertas" },
  { icon: Ticket, name: "Cupons" },
  { icon: TrendingUp, name: "Mais vendidos" },
  { icon: Store, name: "Melhores lojas" },
  { icon: Truck, name: "Frete grátis" }
];

export default function CategoriesSection() {
  return (
    <section className="mt-8">

      {/* HEADER */}
      <div
        className="
          px-4
          flex
          items-center
          justify-between
          mb-6
        "
      >
        <div>
          <span className="text-zinc-500 text-sm">
            EXPLORAR
          </span>

          <h2
            className="
              text-2xl
              font-black
              mt-1
            "
          >
            Categorias
          </h2>
        </div>

        <button
          className="
            text-red-600
            font-semibold
            text-sm
            hover:text-red-700
            transition
          "
        >
          Ver todas
        </button>
      </div>

      {/* GRID */}
      <div
        className="
          px-4
          grid
          grid-cols-5
          gap-y-8
          gap-x-4
        "
      >
        {categories.map((category) => (
          <button
            key={category.name}
            className="
              flex
              flex-col
              items-center
              gap-2
              transition-all
              duration-200
              hover:scale-105
              active:scale-95
            "
          >
            <div
              className="
                w-24
                h-24
                rounded-3xl
                bg-gradient-to-br
                from-white
                to-red-50
                border
                border-red-100
                shadow-md
                flex
                items-center
                justify-center
                transition-all
                duration-200
                hover:shadow-lg
                hover:border-red-200
                hover:-translate-y-1
              "
            >
              <category.icon
                size={42}
                strokeWidth={2.2}
                className="text-red-600"
              />
            </div>

            <span
              className="
                text-[15px]
                font-semibold
                text-center
                text-zinc-700
                leading-tight
              "
            >
              {category.name}
            </span>
          </button>
        ))}
      </div>

    </section>
  );
}