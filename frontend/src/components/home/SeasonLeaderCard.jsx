export default function SeasonLeaderCard() {
  return (
    <section className="mt-8 px-4">

      <button
        className="
          relative
          w-full
          overflow-hidden
          rounded-[32px]
          bg-white
          border
          border-zinc-200
          shadow-xl
          p-6
          text-left
          transition-all
          hover:scale-[1.01]
        "
      >

        {/* Glow */}
        <div
          className="
            absolute
            -top-16
            -right-16
            w-56
            h-56
            rounded-full
            bg-yellow-400/20
            blur-3xl
          "
        />

        {/* Header */}
        <div className="relative z-10 flex items-center justify-between">

          <div>

            <span
              className="
                text-zinc-500
                text-xs
                font-bold
                tracking-widest
              "
            >
              TEMPLO DOS HERÓIS!
            </span>

            <h2
              className="
                text-2xl
                font-black
                mt-1
              "
            >
              Top 1 Cliente
            </h2>

          </div>

          <div
            className="
              w-14
              h-14
              rounded-2xl
              bg-gradient-to-br
              from-yellow-400
              to-orange-500
              flex
              items-center
              justify-center
              text-3xl
              shadow-lg
            "
          >
            👑
          </div>

        </div>

        {/* Usuário */}
        <div
          className="
            relative
            z-10
            flex
            items-center
            gap-4
            mt-6
          "
        >

          <img
            src="https://i.pravatar.cc/300"
            alt="Líder"
            className="
              w-16
              h-16
              rounded-2xl
              object-cover
              border-2
              border-yellow-400
            "
          />

          <div>

            <h3
              className="
                text-xl
                font-bold
              "
            >
              Sain7 
            </h3>

            <p className="text-zinc-500">
              Herói Beta Season 1
            </p>

          </div>

        </div>

        {/* Estatísticas */}
        <div
          className="
            relative
            z-10
            grid
            grid-cols-3
            gap-3
            mt-6
          "
        >

          <div
            className="
              rounded-2xl
              bg-zinc-50
              p-3
              text-center
            "
          >
            <div className="text-xl font-black">
              12.450
            </div>

            <div className="text-xs text-zinc-500">
              XP
            </div>
          </div>

          <div
            className="
              rounded-2xl
              bg-zinc-50
              p-3
              text-center
            "
          >
            <div className="text-xl font-black">
              18
            </div>

            <div className="text-xs text-zinc-500">
              Brasões
            </div>
          </div>

          <div
            className="
              rounded-2xl
              bg-zinc-50
              p-3
              text-center
            "
          >
            <div className="text-xl font-black">
              6
            </div>

            <div className="text-xs text-zinc-500">
              Medalhas
            </div>
          </div>

        </div>

        {/* Rodapé */}
        <div
          className="
            relative
            z-10
            mt-6
            flex
            items-center
            justify-between
            rounded-2xl
            bg-zinc-950
            px-5
            py-4
            text-white
          "
        >

          <div>

            <div
              className="
                text-xs
                uppercase
                tracking-wider
                text-zinc-400
              "
            >
              Ver Perfil Completo
            </div>

            <div
              className="
                font-bold
                mt-1
              "
            >
              Medalhas • Troféus • Regalias
            </div>

          </div>

          <div className="text-2xl">
            →
          </div>

        </div>

      </button>

    </section>
  );
}