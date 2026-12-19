import { useEffect, useState } from "react";

export default function HeroSection() {
  const [hero, setHero] = useState(null);

    useEffect(() => {
    async function loadHero() {
      try {
        const userId = "e4caf553-e6fd-49da-9ebe-2c0fe6455264";
        const response = await fetch(`http://localhost:3000/home/${userId}`);
        const data = await response.json();
        setHero(data.hero || null);
      } catch (error) {
        console.error("Erro carregando hero", error);
      }
    }

    loadHero();
  }, []);

  if (!hero) return null;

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

              DESTAQUE DA VENTORA!

            </div>

                        {/* DESCONTO */}
            {hero.flashSale && (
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

                  {hero.flashSale.discount}% OFF

                </h1>

              </div>
            )}

            {/* TITULO */}
            <p className="
              mt-2
              text-sm
              text-white/90
              font-medium
              leading-snug
            ">

                            {hero.name}

            </p>

            {/* PREÇOS */}
            <div className="
              flex
              items-end
              gap-3
              mt-3
            ">

                           {hero.flashSale && (
                <span className="
                  text-white/50
                  line-through
                  text-sm
                ">

                  R$ {Number(hero.flashSale.originalPrice).toFixed(2).replace(".", ",")}

                </span>
              )}

              <span className="
                text-2xl
                font-black
                text-white
              ">

                R$ {Number(hero.price).toFixed(2).replace(".", ",")}

              </span>

            </div>

                        {/* TEMPO */}
            {hero.flashSale && (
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

                ⏳ Termina em {new Date(hero.flashSale.endAt).toLocaleDateString("pt-BR")}

              </div>
            )}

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
              src={hero.image}
              alt={hero.name}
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