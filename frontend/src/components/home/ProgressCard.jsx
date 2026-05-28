export default function ProgressCard() {

  return (

    <section className="px-4 mt-6">

      <div className="
        relative
        overflow-hidden
        rounded-[32px]
        bg-white
        border
        border-zinc-200
        p-6
        shadow-xl
      ">

        {/* GLOW */}
        <div className="
          absolute
          -right-16
          -top-16
          w-48
          h-48
          rounded-full
          bg-red-500/10
          blur-3xl
        " />

        {/* HEADER */}
        <div className="relative z-10 flex items-start justify-between">

          <div>

            <span className="text-zinc-500 text-sm">
              TEMPORADA ATUAL
            </span>

            <h2 className="
              text-2xl
              font-black
              mt-1
            ">

              Beta Season 1

            </h2>

          </div>

          <div className="
            px-4
            py-2
            rounded-2xl
            bg-red-100
            text-red-700
            text-sm
            font-bold
          ">

            PLATINA II

          </div>

        </div>

        {/* USER */}
        <div className="
          relative
          z-10
          flex
          items-center
          gap-4
          mt-8
        ">

          <img
            src="https://i.pravatar.cc/150"
            alt="user"
            className="
              w-16
              h-16
              rounded-2xl
              object-cover
              shadow-md
            "
          />

          <div>

            <h3 className="
              text-xl
              font-bold
            ">
              Nicolas
            </h3>

            <p className="text-zinc-500">
              840 XP acumulados
            </p>

          </div>

        </div>

        {/* PROGRESS */}
        <div className="relative z-10 mt-8">

          <div className="
            flex
            items-center
            justify-between
            text-sm
            mb-2
          ">

            <span className="text-zinc-500">
              Progresso para DIAMANTE
            </span>

            <span className="font-bold">
              78%
            </span>

          </div>

          <div className="
            h-4
            rounded-full
            bg-zinc-100
            overflow-hidden
          ">

            <div className="
              h-full
              w-[78%]
              rounded-full
              bg-gradient-to-r
              from-red-500
              to-red-700
            " />

          </div>

        </div>

        {/* BADGE */}
        <div className="
          relative
          z-10
          mt-8
          flex
          items-center
          justify-between
          rounded-3xl
          bg-zinc-950
          p-5
          text-white
        ">

          <div>

            <span className="text-zinc-400 text-sm">
              BADGE EQUIPADA
            </span>

            <h4 className="
              text-xl
              font-bold
              mt-1
            ">

              Beta Pioneiro

            </h4>

          </div>

          <div className="
            w-14
            h-14
            rounded-2xl
            bg-gradient-to-br
            from-yellow-400
            to-orange-500
            flex
            items-center
            justify-center
            text-2xl
            shadow-lg
          ">

            🏆

          </div>

        </div>

      </div>

    </section>

  );

}