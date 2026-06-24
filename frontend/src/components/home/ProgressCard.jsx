export default function ProgressCard() {
  return (
    <section className="px-4 mt-6">

      <div
        className="
          bg-white
          rounded-[32px]
          overflow-hidden
          border
          border-zinc-100
          shadow-xl
        "
      >

        {/* CONTEÚDO */}
        <div className="p-6">

          {/* HEADER */}
          <div className="flex justify-between items-start">

            <div>
              <p className="
                text-xs
                uppercase
                tracking-[3px]
                font-bold
                text-zinc-400
              ">
                Beta Season 1
              </p>

              <h2 className="
                text-4xl
                font-black
                text-zinc-900
                mt-1
              ">
                PLATINA II
              </h2>
            </div>

            {/* EMBLEMA */}
            <div
              className="
                w-20
                h-20
                bg-white
                rounded-2xl
                shadow-lg
                flex
                items-center
                justify-center
              "
            >
              <img
                src="/ranks/platina.png"
                alt="Platina"
                className="w-14"
              />
            </div>

          </div>

          {/* USUÁRIO */}
          <div className="mt-6 flex items-center gap-4">

            <img
              src="https://i.pravatar.cc/150"
              alt="avatar"
              className="
                w-16
                h-16
                rounded-2xl
                object-cover
                border-2
                border-zinc-100
              "
            />

            <div className="flex-1">

              <h3 className="
                text-2xl
                font-bold
                text-zinc-900
              ">
                Nicolas
              </h3>

              <p className="
                text-zinc-500
                text-sm
              ">
                840 XP acumulados
              </p>

            </div>

          </div>

          {/* PROGRESSO */}
          <div className="mt-5">

            <div className="
              flex
              justify-end
              mb-2
            ">

              <span className="
                text-red-600
                font-bold
                text-sm
              ">
                78% para DIAMANTE
              </span>

            </div>

            <div className="
              h-4
              bg-zinc-200
              rounded-full
              overflow-hidden
            ">

              <div
                className="
                  h-full
                  rounded-full
                  bg-gradient-to-r
                  from-red-500
                  via-red-600
                  to-red-700
                  shadow-md
                "
                style={{ width: "78%" }}
              />

            </div>

          </div>

        </div>

        {/* RODAPÉ */}
        <div
          className="
            bg-black
            text-white
            px-6
            py-5
            flex
            items-center
            justify-between
          "
        >

          <div className="flex items-center gap-3">

            <div
              className="
                w-8
                h-8
                rounded-full
                bg-white/10
                flex
                items-center
                justify-center
              "
            >
              🛡️
            </div>

            <div>

              <p className="
                text-[11px]
                uppercase
                tracking-[2px]
                text-zinc-400
                font-bold
              ">
                Badge Equipada
              </p>

              <h4 className="
                font-bold
                text-lg
              ">
                Comprador Elite
              </h4>

            </div>

          </div>

          <span
            className="
              text-zinc-500
              font-semibold
            "
          >
            Ventora Prime
          </span>

        </div>

      </div>

    </section>
  );
}