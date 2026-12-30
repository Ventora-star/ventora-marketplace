import { useEffect, useState } from "react";
import {
  Home,
  Settings,
  ShoppingCart,
  Store,
  Trophy,
} from "lucide-react";

// Barra inferior — só no mobile, estilo Mercado Livre mas em meia-lua.
// Ideia do Nicolas (2026-12-30): a barra é circular, tipo uma meia-lua,
// o botão da página atual fica vermelho (no Mercado Livre fica azul), e
// o Início no meio é redondo, levemente superior aos demais, saindo da
// barra com contorno. O botão que leva à tela do carrinho mora aqui.
// O código antigo dessa barra se perdeu — esta é a recriação, para
// refinar até a perfeição.

const TABS = [
  { key: "cart", label: "Carrinho", icon: ShoppingCart },
  { key: "stores", label: "Lojas", icon: Store },
  { key: "home", label: "Início", icon: Home, center: true },
  { key: "ranking", label: "Ranking", icon: Trophy },
  { key: "settings", label: "Configurações", icon: Settings },
];

export default function BottomNavBar({
  userId = "e4caf553-e6fd-49da-9ebe-2c0fe6455264",
  active = "home",
  onNavigate,
}) {
  const [cartCount, setCartCount] = useState(0);

  // Selo do carrinho: quantos itens o usuário tem no carrinho.
  useEffect(() => {
    async function loadCartCount() {
      try {
        const response = await fetch(
          `http://localhost:3000/cart/${userId}`
        );
        const data = await response.json();
        const items = Array.isArray(data) ? data : data.items || [];
        setCartCount(items.length);
      } catch (error) {
        console.error("Erro carregando carrinho", error);
      }
    }

    loadCartCount();
  }, [userId]);

  return (
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-50"
      aria-label="Navegação principal"
    >
      <div className="relative bg-white border-t border-zinc-200 rounded-t-[36px] shadow-[0_-8px_30px_rgba(0,0,0,0.10)]">
        <div className="grid grid-cols-5 px-2 pt-2 pb-3">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = active === tab.key;

            if (tab.center) {
              return (
                <button
                  key={tab.key}
                  onClick={() => onNavigate?.(tab.key)}
                  aria-label={tab.label}
                  className="relative flex flex-col items-center"
                >
                  <span
                    className="
                      absolute -top-7
                      flex h-14 w-14 items-center justify-center
                      rounded-full
                      bg-gradient-to-br from-red-600 to-red-800
                      text-white
                      ring-4 ring-white
                      shadow-lg shadow-red-500/30
                      hover:scale-105 transition
                    "
                  >
                    <Icon size={24} />
                  </span>
                  <span
                    className={`mt-8 text-[10px] font-bold ${
                      isActive ? "text-red-600" : "text-zinc-500"
                    }`}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            }

            return (
              <button
                key={tab.key}
                onClick={() => onNavigate?.(tab.key)}
                className="relative flex flex-col items-center gap-1 py-1"
              >
                <span className="relative">
                  <Icon
                    size={22}
                    className={isActive ? "text-red-600" : "text-zinc-500"}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  {tab.key === "cart" && cartCount > 0 && (
                    <span className="absolute -top-2 -right-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  )}
                </span>
                <span
                  className={`text-[10px] ${
                    isActive
                      ? "text-red-600 font-bold"
                      : "text-zinc-500 font-medium"
                  }`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
