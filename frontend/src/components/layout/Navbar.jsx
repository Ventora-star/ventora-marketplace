import {
  Search,
  Bell,
  MapPin,
  Trophy,
  Heart,
  ShoppingCart
} from "lucide-react";

export default function Navbar({ onProfileClick, onSearchClick }) {
  return (
    <header
      className="
        sticky
        top-0
        z-50
        backdrop-blur-xl
        bg-white/70
        border-b
        border-zinc-200
      "
    >
      <div className="max-w-7xl mx-auto px-4 py-3">

        {/* LINHA PRINCIPAL */}
        <div className="flex items-center gap-3">

          {/* PERFIL */}
          <button
            onClick={onProfileClick}
            className="
              w-12
              h-12
              rounded-2xl
              overflow-hidden
              border
              border-zinc-200
              shadow-sm
              hover:scale-105
              transition
            "
          >
            <img
              src="https://i.pravatar.cc/100"
              alt="Perfil"
              className="w-full h-full object-cover"
            />
          </button>

          {/* BUSCA */}
          <div className="flex-1 relative">

            <input
              type="text"
              readOnly
              onClick={onSearchClick}
              placeholder="Buscar na Ventora"
              className="
                w-full
                h-12
                rounded-2xl
                bg-white
                border
                border-zinc-200
                pl-5
                pr-12
                text-sm
                outline-none
                shadow-sm
                focus:border-red-500
                focus:ring-2
                focus:ring-red-100
                transition
              "
            />

            <div
              className="
                absolute
                right-4
                top-1/2
                -translate-y-1/2
                text-zinc-400
              "
            >
              <Search size={18} />
            </div>

          </div>

          {/* NOTIFICAÇÕES */}
          <button
            className="
              relative
              w-12
              h-12
              rounded-2xl
              bg-white
              border
              border-zinc-200
              shadow-sm
              flex
              items-center
              justify-center
              hover:scale-105
              transition
            "
          >
            <Bell size={20} />

            <div
              className="
                absolute
                -top-1
                -right-1
                w-5
                h-5
                rounded-full
                bg-red-600
                text-white
                text-[10px]
                flex
                items-center
                justify-center
                font-bold
              "
            >
              5
            </div>

          </button>

          {/* ASSISTENTE VENTORA */}
          <button
            className="
              hidden
              lg:flex
              items-center
              gap-3
              px-4
              h-12
              rounded-2xl
              bg-gradient-to-br
              from-red-600
              to-red-800
              text-white
              font-bold
              shadow-lg
              shadow-red-500/30
              hover:scale-105
              transition
            "
          >
            <div
              className="
                w-8
                h-8
                rounded-xl
                bg-white/20
                flex
                items-center
                justify-center
                font-black
              "
            >
              V
            </div>

            <span className="text-sm">
              Assistente Ventora
            </span>
          </button>

          {/* MOBILE */}
          <button
            className="
              lg:hidden
              w-12
              h-12
              rounded-2xl
              bg-gradient-to-br
              from-red-600
              to-red-800
              text-white
              font-black
              text-xl
              shadow-lg
              shadow-red-500/30
              flex
              items-center
              justify-center
            "
          >
            V
          </button>

        </div>

        {/* BARRA SECUNDÁRIA DESKTOP */}
        <div
          className="
            hidden
            lg:flex
            items-center
            justify-between
            mt-4
            pt-3
            border-t
            border-zinc-200
          "
        >

          {/* ENDEREÇO */}
          <button
            className="
              flex
              items-center
              gap-2
              text-sm
              text-zinc-600
              hover:text-red-600
              transition
            "
          >
            <MapPin size={16} />

            <span>
              Entregar em Embu-Guaçu • 06900-000
            </span>
          </button>

          {/* MENU */}
          <div className="flex items-center gap-8">

            <button
              className="
                flex
                items-center
                gap-2
                text-sm
                text-zinc-600
                hover:text-red-600
                transition
              "
            >
              <Trophy size={16} />
              Ranking
            </button>

            <button
              className="
                flex
                items-center
                gap-2
                text-sm
                text-zinc-600
                hover:text-red-600
                transition
              "
            >
              <Heart size={16} />
              Favoritos
            </button>

            <button
              className="
                flex
                items-center
                gap-2
                text-sm
                text-zinc-600
                hover:text-red-600
                transition
              "
            >
              <ShoppingCart size={16} />
              Carrinho
            </button>

          </div>

        </div>

      </div>
    </header>
  );
}