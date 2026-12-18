export default function HeroSection() {

  return (

    <section className="px-4 pt-6">

      <div className="
        relative
        overflow-hidden
        rounded-[32px]
        bg-gradient-to-br
        from-[#d10018]
        via-[#bb0015]
        to-[#7a000e]
        p-5
        shadow-[0_20px_60px_-12px_rgba(187,0,21,0.55)]
        border
        border-white/10
        transition-all
        duration-500
        hover:scale-[1.01]
      ">

        {/* TEXTURA PREMIUM */}
        <div className="
          absolute
          inset-0
          opacity-[0.06]
          mix-blend-soft-light
        ">

          <div className="
            absolute
            inset-0
            bg-[radial-gradient(circle_at_top_left,white,transparent_40%)]
          " />

        </div>

        {/* GLOW */}
        <div className="
          absolute
          -top-20
          -right-20
          w-72
          h-72
          bg-red-400/20
          rounded-full
          blur-3xl
        " />

        <div className="
          relative
          z-10
          flex
          items-center
          justify-between
        ">

          {/* ESQUERDA */}
          <div className="w-[62%]">

            {/* TAG */}
            <div className="
              inline-flex
              items-center
              gap-2
              bg-white/15
              border
              border-white/10
              shadow-lg
              backdrop-blur-md
              px-3
              py-1.5
              rounded-full
              text-[10px]
              tracking-widest
              font-bold
              uppercase
              text-white
            ">

              MAIS VENDIDO HOJE

            </div>

            {/* DESCONTO */}
            <div className="mt-3">

              <h1
                className="
                  text-4xl
                  leading-none
                  font-black
                "
                style={{
                  color: "#39FF14",
                  textShadow: `
                    0 0 10px rgba(57,255,20,0.55),
                    0 0 20px rgba(57,255,20,0.25)
                  `
                }}
              >

                20% OFF

              </h1>

            </div>

            {/* TITULO */}
            <p className="
              mt-2
              text-sm
              text-white/90
              font-medium
              leading-snug
            ">

              Fone de Ouvido Bluetooth
              Noise Cancelling

            </p>

            {/* PREÇOS */}
            <div className="
              flex
              items-end
              gap-3
              mt-3
            ">

              <span className="
                text-white/50
                line-through
                text-sm
              ">

                R$ 549,90

              </span>

              <span className="
                text-2xl
                font-black
                text-white
              ">

                R$ 439,92

              </span>

            </div>

            {/* TEMPO */}
            <div className="
              mt-4
              inline-flex
              items-center
              gap-2
              px-3
              py-2
              rounded-2xl
              bg-black/20
              border
              border-white/10
              text-white
              text-xs
              font-semibold
              backdrop-blur-md
            ">

              ⏳ Termina em 02:14:59

            </div>

          </div>

          {/* DIREITA */}
          <div className="
            relative
right-auto
top-auto
translate-y-0
w-[38%]
shrink-0
md:absolute
md:right-[-5%]
md:top-1/2
md:-translate-y-1/2
md:w-1/2
          ">

            <img
              src="https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1200&auto=format&fit=crop"
              alt="Headset"
              className="
                w-full
                drop-shadow-[0_25px_40px_rgba(0,0,0,0.45)]
                transform
                -rotate-4
                scale-75
                object-center
                transition-transform
                duration-700
              "
            />

          </div>

        </div>

      </div>

    </section>

  );

}