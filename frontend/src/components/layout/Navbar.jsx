export default function Navbar() {

  return (

    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/70 border-b border-zinc-200">

      <div className="max-w-7xl mx-auto px-4 py-3">

        <div className="flex items-center gap-3">

          {/* FOTO PERFIL */}
          <button className="w-12 h-12 rounded-2xl overflow-hidden border border-zinc-200 shadow-sm">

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
                transition
              "
            />

            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">

              🔍

            </span>

          </div>

          {/* NOTIFICAÇÃO */}
          <button className="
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
          ">

            🔔

            <div className="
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
            ">
              5
            </div>

          </button>

          {/* ASSISTENTE VENTORA */}
          <button className="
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
            hover:scale-105
            transition
          ">

            V

          </button>

        </div>

      </div>

    </header>

  );

}