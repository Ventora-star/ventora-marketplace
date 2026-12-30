import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  CreditCard,
  FileText,
  Gift,
  Heart,
  HelpCircle,
  LifeBuoy,
  Lightbulb,
  LogOut,
  MapPin,
  Package,
  Pencil,
  RefreshCw,
  Route,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Store,
  Ticket,
  TrendingUp,
  Wallet,
} from "lucide-react";

// Tela de Perfil — codada a partir da imagem, o codigo original se perdeu pelo tempo.
// Sem barra de navegação inferior (erro no desenho, desconsiderada).
// O grupo "Negócio" só aparece para vendedores (isVendor).
// Os itens do menu são botões por enquanto: cada tela vem uma por vez, depois.

const QUICK_ACTIONS = [
  { key: "orders", label: "Meus pedidos", icon: Package },
  { key: "addresses", label: "Meus endereços", icon: MapPin },
  { key: "favorites", label: "Favoritos", icon: Heart },
  { key: "edit-profile", label: "Editar perfil", icon: Pencil },
];

const MENU_GROUPS = [
  {
    title: "Financeiro",
    icon: Wallet,
    items: [
      { key: "payments", label: "Pagamentos / Carteira", icon: CreditCard },
    ],
  },
  {
    title: "Negócio",
    icon: Store,
    vendorOnly: true,
    items: [
      { key: "seller-panel", label: "Painel do vendedor", icon: Store },
    ],
  },
  {
    title: "Sistema",
    icon: Settings,
    items: [
      { key: "privacy", label: "Privacidade", icon: Shield },
      { key: "security", label: "Segurança", icon: ShieldCheck },
      { key: "terms", label: "Termos de uso", icon: FileText },
      { key: "updates", label: "Atualizações", icon: RefreshCw },
      { key: "rules-clients", label: "Regras para clientes", icon: BookOpen },
      { key: "rules-sellers", label: "Regras para vendedores", icon: Store },
    ],
  },
  {
    title: "Suporte",
    icon: LifeBuoy,
    items: [
      { key: "help", label: "Ajuda / Suporte", icon: HelpCircle },
      { key: "saving-tips", label: "Dicas para economizar", icon: Lightbulb },
      { key: "rank-up", label: "Como subir no ranking", icon: TrendingUp },
      {
        key: "seller-benefits",
        label: "Benefícios de vender na Ventora",
        icon: Gift,
      },
      { key: "coupons", label: "Como ganhar cupons", icon: Ticket },
    ],
  },
  {
    title: "Extra",
    icon: Sparkles,
    items: [{ key: "journey", label: "A estrada até aqui", icon: Route }],
  },
];

// Chave da patente (ex.: "OURO_1") -> nome de exibição (ex.: "Ouro 1").
// O endpoint GET /ranking/:userId devolve só a chave, sem nome e sem rótulo.
const RANK_LABELS = {
  BRONZE_1: "Bronze 1",
  BRONZE_2: "Bronze 2",
  BRONZE_3: "Bronze 3",
  PRATA_1: "Prata 1",
  PRATA_2: "Prata 2",
  PRATA_3: "Prata 3",
  OURO_1: "Ouro 1",
  OURO_2: "Ouro 2",
  OURO_3: "Ouro 3",
  PLATINA_1: "Platina 1",
  PLATINA_2: "Platina 2",
  PLATINA_3: "Platina 3",
  DIAMANTE_1: "Diamante 1",
  DIAMANTE_2: "Diamante 2",
  DIAMANTE_3: "Diamante 3",
  MESTRE_1: "Mestre Ventora 1",
  MESTRE_2: "Mestre Ventora 2",
  VENTORA_SUPREMO: "Ventora Supremo",
};

export default function ProfileScreen({
  userId = "e4caf553-e6fd-49da-9ebe-2c0fe6455264",
  isVendor = false,
  onBack,
  onEditProfile,
  onSelectItem,
  onLogout,
}) {
  // Nome e patente começam com os do desenho e são trocados pelos
  // dados de verdade quando o backend responde.
  const [profile, setProfile] = useState({
    name: "Carlos Alberto",
    rankLabel: "Cliente Diamante",
    avatar: "https://i.pravatar.cc/100",
  });

  useEffect(() => {
    async function loadProfile() {
      try {
        const response = await fetch(
          `http://localhost:3000/ranking/${userId}`
        );
        const data = await response.json();
        const name = data?.user?.name ?? data?.name;
        // O endpoint devolve { userId, points, rank } — rank é a chave
        // (ex.: "OURO_1") e não vem nome. Sem nome, fica o do desenho.
        const rankKey = data?.rank;
        const rankName = rankKey
          ? (RANK_LABELS[rankKey] ?? rankKey)
          : null;
        const rankLabel = rankName
          ? `${isVendor ? "Vendedor" : "Cliente"} ${rankName}`
          : null;

        if (name || rankLabel) {
          setProfile((current) => ({
            ...current,
            ...(name ? { name } : {}),
            ...(rankLabel ? { rankLabel } : {}),
          }));
        }
      } catch (error) {
        console.error("Erro carregando perfil", error);
      }
    }

    loadProfile();
  }, [userId, isVendor]);

  const groups = MENU_GROUPS.filter(
    (group) => !group.vendorOnly || isVendor
  );

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-zinc-100">
      <div className="mx-auto w-full max-w-[480px] min-h-screen bg-white shadow-xl">
        {/* CABEÇALHO */}
        <div className="bg-gradient-to-br from-red-700 via-red-600 to-red-800 px-5 pt-5 pb-6 text-white rounded-b-[32px]">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              aria-label="Voltar"
              className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/10 transition"
            >
              <ArrowLeft size={22} />
            </button>

            <h1 className="text-lg font-bold">Perfil</h1>

            <button
              onClick={onEditProfile}
              className="text-sm font-semibold hover:underline"
            >
              Editar
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <img
              src={profile.avatar}
              alt={profile.name}
              className="h-16 w-16 rounded-2xl border-2 border-white/40 object-cover"
            />
            <div>
              <h2 className="text-xl font-bold leading-tight">
                {profile.name}
              </h2>
              <p className="text-sm text-red-100">{profile.rankLabel}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-2">
            {QUICK_ACTIONS.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.key}
                  onClick={() => onSelectItem?.(action.key)}
                  className="flex flex-col items-center gap-1.5 rounded-2xl bg-white/10 px-1 py-3 text-white hover:bg-white/20 transition"
                >
                  <Icon size={20} />
                  <span className="text-[11px] leading-tight text-center font-medium">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MENU */}
        <div className="px-4 py-6 space-y-6">
          {groups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <section key={group.title}>
                <h3 className="flex items-center gap-2 px-2 text-sm font-bold text-zinc-900">
                  <GroupIcon size={16} className="text-zinc-500" />
                  {group.title}
                </h3>

                <div className="mt-2 divide-y divide-zinc-100 rounded-2xl border border-zinc-100 bg-white">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.key}
                        onClick={() => onSelectItem?.(item.key)}
                        className="flex w-full items-center gap-3 px-4 py-3.5 text-left hover:bg-zinc-50 transition"
                      >
                        <Icon size={18} className="text-zinc-500" />
                        <span className="flex-1 text-sm font-medium text-zinc-800">
                          {item.label}
                        </span>
                        <ChevronRight size={16} className="text-zinc-300" />
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <button
            onClick={onLogout}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-red-50 py-3.5 text-sm font-bold text-red-600 hover:bg-red-100 transition"
          >
            <LogOut size={18} />
            Sair da conta
          </button>
        </div>
      </div>
    </div>
  );
}
