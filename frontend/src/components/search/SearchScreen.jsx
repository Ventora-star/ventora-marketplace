import { useEffect, useRef, useState } from "react";

import {
  ArrowLeft,
  Check,
  Clock,
  History,
  Search,
  Sparkles,
  X,
} from "lucide-react";

// Tela de Pesquisa — a próxima depois do perfil.
// Ideia do Nicolas (2026-12-29): ao tocar para digitar na barra de busca,
// a tela desfoca e aparecem o histórico de pesquisa (cada item com um "x"
// para excluir e a Inteligência parar de levar em conta) e, mais abaixo,
// produtos recomendados com base nesse histórico.
//
// Excluir em lote (2026-12-30): o botão "Ver tudo" abre a lista completa
// do histórico (as recomendações somem para dar espaço) com os botões
// "Selecionar" e "Limpar tudo". Em "Selecionar", cada item ganha uma
// caixa para marcar; marcando algum, aparece "Limpar selecionados".
//
// O histórico fica guardado no navegador (localStorage) por enquanto:
// ainda não existe endpoint de histórico no backend. Para a Inteligência
// ler o histórico de verdade, falta o passo do backend — está marcado
// no documento, não foi inventado aqui.
//
// "O que a Ventora pesquisaria?" (2026-12-30): sugestões de busca de
// verdade, não enfeite — palavras tiradas dos produtos em alta e das
// escolhas da Inteligência, sem repetir o que já está no histórico.
// Tocar numa sugestão faz a busca de verdade com aquele termo.
//
// Sem produtos falsos: as recomendações vêm de GET /home/:userId e os
// resultados da busca vêm de GET /products, filtrados pelo termo. Se o
// backend não responder, a tela mostra o estado vazio — nunca mock.

const HISTORY_KEY = "ventora_search_history";
const HISTORY_LIMIT = 10;
const HISTORY_PREVIEW = 5;

function loadHistory() {
  try {
    const saved = JSON.parse(
      window.localStorage.getItem(HISTORY_KEY) || "[]"
    );
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveHistory(history) {
  window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
}

// Normaliza para a busca ignorar acento e maiúscula/minúscula.
function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function formatPrice(price) {
  const value = Number(price || 0);
  const [, cents] = value.toFixed(2).split(".");
  return { whole: Math.floor(value), cents };
}

// Sugestões da Inteligência: palavras dos produtos em alta e das
// escolhas Ventora, na ordem em que a Inteligência os traz — primeiro
// os que combinam com o histórico, depois o resto em alta. Sem
// repetir termos já pesquisados, sem palavra inventada, no máximo 6.
// Se não houver dado nenhum, volta vazio e a seção some.
const STOPWORDS = new Set([
  "de",
  "do",
  "da",
  "dos",
  "das",
  "com",
  "para",
  "por",
  "em",
  "um",
  "uma",
  "os",
  "as",
  "o",
  "a",
  "e",
  "pro",
]);

function buildVentoraSuggestions(history, recommendations) {
  const searchedWords = new Set(
    history.flatMap((item) =>
      normalize(item)
        .split(/[^a-z0-9]+/)
        .filter(Boolean)
    )
  );
  const seen = new Set();
  const suggestions = [];

  // Em alta e Escolha Ventora primeiro; o resto depois.
  const ordered = [...recommendations].sort((a, b) => {
    const rank = (product) =>
      product.badge === "hot" ? 0 : product.badge === "ventora" ? 1 : 2;
    return rank(a) - rank(b);
  });

  // Primeiro os produtos que combinam com o histórico, depois os demais.
  const matchesHistory = (product) =>
    history.some((item) =>
      normalize(product.name || "").includes(normalize(item))
    );
  const sorted = [
    ...ordered.filter(matchesHistory),
    ...ordered.filter((product) => !matchesHistory(product)),
  ];

  const wordsOf = (product) =>
    String(product.name || "").split(/[\s-]+/).filter(Boolean);

  // Passa 1: a primeira palavra de cada produto — a sugestão fica
  // variada (um produto não ocupa todos os lugares). Passa 2: o resto
  // das palavras, para completar até 6.
  for (let pass = 0; pass < 2 && suggestions.length < 6; pass++) {
    for (const product of sorted) {
      const words = wordsOf(product);
      const candidates = pass === 0 ? words.slice(0, 1) : words.slice(1);
      for (const rawWord of candidates) {
        const word = normalize(rawWord);
        if (
          word.length < 3 ||
          STOPWORDS.has(word) ||
          searchedWords.has(word) ||
          seen.has(word)
        ) {
          continue;
        }
        seen.add(word);
        // Mostra a palavra como ela aparece no nome do produto.
        suggestions.push(rawWord);
        if (suggestions.length >= 6) return suggestions;
      }
    }
  }

  return suggestions;
}

function ProductCard({ product }) {
  const { whole, cents } = formatPrice(product.price);

  return (
    <div className="relative z-0 hover:z-30 bg-white rounded-[28px] overflow-visible border border-zinc-200 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
      {product.discount && (
        <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">
          {product.discount}% OFF
        </div>
      )}

      {product.badge === "hot" && (
        <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-red-100 text-red-600 text-xs font-bold">
          🔥 Em Alta
        </div>
      )}

      {product.badge === "ventora" && (
        <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-yellow-100 text-yellow-700 text-xs font-bold">
          ✨ Escolha Ventora
        </div>
      )}

      {product.badge === "recommended" && (
        <div className="absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">
          ❤️ Para Você
        </div>
      )}

      <div className="h-44 overflow-hidden rounded-t-[28px] bg-zinc-100">
        <img
          src={
            product.image ||
            "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=1200&auto=format&fit=crop"
          }
          alt={product.name || "Produto"}
          className="w-full h-full object-cover hover:scale-105 transition duration-500"
        />
      </div>

      <div className="p-4">
        <h3 className="font-semibold text-zinc-800 leading-tight min-h-[44px]">
          {product.name}
        </h3>

        {product.oldPrice && (
          <div className="mt-3 text-zinc-400 text-sm line-through">
            R$ {product.oldPrice}
          </div>
        )}

        <div className="flex items-start mt-1">
          <span className="text-lg mr-1">R$</span>
          <span className="text-3xl font-black">{whole}</span>
          <span className="text-sm font-bold translate-y-1">{cents}</span>
        </div>

        {product.installments && (
          <div className="text-green-600 text-sm font-medium mt-1">
            {product.installments}
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-3">
          {product.freeShipping && (
            <span className="px-2 py-1 rounded-full bg-green-50 text-green-700 text-[11px] font-bold">
              Frete grátis
            </span>
          )}

          <span className="px-2 py-1 rounded-full bg-zinc-100 text-zinc-600 text-[11px]">
            Ventora IA
          </span>
        </div>
      </div>
    </div>
  );
}

export default function SearchScreen({
  userId = "e4caf553-e6fd-49da-9ebe-2c0fe6455264",
  onBack,
}) {
  const [term, setTerm] = useState("");
  const [submittedTerm, setSubmittedTerm] = useState("");
  const [history, setHistory] = useState(loadHistory);
  const [recommendations, setRecommendations] = useState([]);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [showAllRecommendations, setShowAllRecommendations] =
    useState(false);
  const [showAllHistory, setShowAllHistory] = useState(false);
  const [selecting, setSelecting] = useState(false);
  const [selected, setSelected] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Recomendações da Inteligência — as mesmas do Escolhas Ventora.
  useEffect(() => {
    async function loadRecommendations() {
      try {
        const response = await fetch(
          `http://localhost:3000/home/${userId}`
        );
        const data = await response.json();

        setRecommendations([
          ...(data.recommended || []),
          ...(data.trending || []),
          ...(data.newProducts || []),
        ]);
      } catch (error) {
        console.error("Erro carregando recomendações", error);
        setRecommendations([]);
      }
    }

    loadRecommendations();
  }, [userId]);

  function exitHistoryModes() {
    setShowAllHistory(false);
    setSelecting(false);
    setSelected([]);
  }

  function runSearch(value) {
    const clean = value.trim();
    if (!clean) return;

    exitHistoryModes();

    // Mostra o termo no campo, para o "x" dele voltar às sugestões.
    setTerm(clean);

    // Guarda no histórico: o mais recente primeiro, sem repetir.
    setHistory((current) => {
      const next = [
        clean,
        ...current.filter(
          (item) => normalize(item) !== normalize(clean)
        ),
      ].slice(0, HISTORY_LIMIT);
      saveHistory(next);
      return next;
    });

    setSubmittedTerm(clean);
    setSearched(true);
    searchProducts(clean);
  }

  async function searchProducts(value) {
    try {
      const response = await fetch("http://localhost:3000/products");
      const data = await response.json();
      const products = Array.isArray(data) ? data : data.products || [];

      setResults(
        products.filter((product) =>
          normalize(product.name).includes(normalize(value))
        )
      );
    } catch (error) {
      console.error("Erro buscando produtos", error);
      setResults([]);
    }
  }

  // O "x" de cada item do histórico: tira o termo, e a Inteligência
  // para de levá-lo em conta.
  function removeFromHistory(value) {
    setHistory((current) => {
      const next = current.filter(
        (item) => normalize(item) !== normalize(value)
      );
      saveHistory(next);
      if (next.length === 0) exitHistoryModes();
      return next;
    });
  }

  function clearHistory() {
    setHistory([]);
    saveHistory([]);
    exitHistoryModes();
  }

  // Excluir em lote: marca/desmarca um item na seleção.
  function toggleSelect(value) {
    setSelected((current) =>
      current.some((item) => normalize(item) === normalize(value))
        ? current.filter((item) => normalize(item) !== normalize(value))
        : [...current, value]
    );
  }

  // Apaga só os marcados e sai do modo de seleção.
  function clearSelected() {
    setHistory((current) => {
      const next = current.filter(
        (item) =>
          !selected.some(
            (marked) => normalize(marked) === normalize(item)
          )
      );
      saveHistory(next);
      if (next.length === 0) exitHistoryModes();
      return next;
    });
    setSelected([]);
    setSelecting(false);
  }

  function backToSuggestions() {
    setTerm("");
    setSubmittedTerm("");
    setResults([]);
    setSearched(false);
    exitHistoryModes();
    inputRef.current?.focus();
  }

  // Na prévia aparecem só os 5 mais recentes; "Ver tudo" mostra a
  // lista completa e esconde as recomendações para dar espaço.
  const visibleHistory = showAllHistory
    ? history
    : history.slice(0, HISTORY_PREVIEW);

  // "O que a Ventora pesquisaria?" — do histórico + do que está em alta.
  const ventoraSuggestions = buildVentoraSuggestions(
    history,
    recommendations
  );

  return (
    <div className="fixed inset-0 z-[60] overflow-y-auto bg-white/70 backdrop-blur-xl">
      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 pb-16">
        {/* BARRA DE BUSCA */}
        <div className="sticky top-0 z-20 flex items-center gap-3 bg-white/70 backdrop-blur-xl py-4">
          <button
            onClick={onBack}
            aria-label="Voltar"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white border border-zinc-200 shadow-sm hover:scale-105 transition"
          >
            <ArrowLeft size={20} />
          </button>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={term}
              onChange={(event) => {
                setTerm(event.target.value);
                // Apagou tudo: volta para o histórico e as recomendações.
                if (!event.target.value.trim() && searched) {
                  backToSuggestions();
                }
              }}
              onKeyDown={(event) => {
                if (event.key === "Enter") runSearch(term);
              }}
              placeholder="Buscar na Ventora"
              className="w-full h-12 rounded-2xl bg-white border border-zinc-200 pl-5 pr-12 text-sm outline-none shadow-sm focus:border-red-500 focus:ring-2 focus:ring-red-100 transition"
            />

            {term ? (
              <button
                onClick={backToSuggestions}
                aria-label="Limpar busca"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 transition"
              >
                <X size={18} />
              </button>
            ) : (
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400">
                <Search size={18} />
              </div>
            )}
          </div>
        </div>

        {searched ? (
          /* RESULTADOS DA BUSCA */
          <section className="mt-2">
            <div className="px-4 flex items-center gap-3">
              <button
                onClick={backToSuggestions}
                className="flex shrink-0 items-center gap-1 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-bold text-zinc-600 hover:bg-zinc-200 transition"
              >
                <ArrowLeft size={14} />
                Voltar à pesquisa
              </button>
              <p className="min-w-0 truncate text-sm text-zinc-500">
                Resultados para{" "}
                <span className="font-bold text-zinc-900">
                  &ldquo;{submittedTerm}&rdquo;
                </span>
              </p>
            </div>

            {results.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                {results.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-[28px] border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
                <Search size={28} className="mx-auto text-zinc-300" />
                <p className="mt-4 font-bold text-zinc-800">
                  Nenhum produto encontrado
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Tenta outra palavra, ou volta para as recomendações.
                </p>
                <button
                  onClick={backToSuggestions}
                  className="mt-5 rounded-full bg-red-600 px-5 py-2.5 text-sm font-bold text-white hover:bg-red-700 transition"
                >
                  Ver recomendações
                </button>
              </div>
            )}
          </section>
        ) : (
          <>
            {/* HISTÓRICO DE PESQUISA */}
            <section className="mt-2">
              <div className="px-4 flex items-center justify-between gap-2">
                <h2 className="flex items-center gap-2 text-lg font-black">
                  <History size={18} className="text-zinc-500" />
                  Histórico de pesquisa
                </h2>

                <div className="flex items-center gap-3">
                  {showAllHistory ? (
                    <>
                      <button
                        onClick={() => {
                          setSelecting((current) => !current);
                          setSelected([]);
                        }}
                        className="text-sm font-semibold text-red-600 hover:underline"
                      >
                        {selecting ? "Cancelar" : "Selecionar"}
                      </button>
                      <button
                        onClick={() => setShowAllHistory(false)}
                        className="text-sm font-semibold text-zinc-500 hover:underline"
                      >
                        Ver menos
                      </button>
                    </>
                  ) : (
                    history.length > HISTORY_PREVIEW && (
                      <button
                        onClick={() => setShowAllHistory(true)}
                        className="text-sm font-semibold text-red-600 hover:underline"
                      >
                        Ver tudo
                      </button>
                    )
                  )}

                  {history.length > 0 && (
                    <button
                      onClick={clearHistory}
                      className="text-sm font-semibold text-red-600 hover:underline"
                    >
                      Limpar tudo
                    </button>
                  )}
                </div>
              </div>

              {history.length > 0 ? (
                <>
                  <div className="mt-3 divide-y divide-zinc-100 rounded-2xl border border-zinc-100 bg-white shadow-sm">
                    {visibleHistory.map((item) => {
                      const isSelected = selected.some(
                        (marked) => normalize(marked) === normalize(item)
                      );

                      return (
                        <div
                          key={item}
                          className="flex items-center gap-3 px-4 py-3"
                        >
                          {selecting ? (
                            <button
                              onClick={() => toggleSelect(item)}
                              aria-label={
                                isSelected
                                  ? `Desmarcar "${item}"`
                                  : `Marcar "${item}"`
                              }
                              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition ${
                                isSelected
                                  ? "border-red-600 bg-red-600 text-white"
                                  : "border-zinc-300 bg-white text-transparent"
                              }`}
                            >
                              <Check size={16} strokeWidth={3} />
                            </button>
                          ) : (
                            <Clock
                              size={16}
                              className="shrink-0 text-zinc-400"
                            />
                          )}

                          <button
                            onClick={() =>
                              selecting
                                ? toggleSelect(item)
                                : runSearch(item)
                            }
                            className="flex-1 text-left text-sm font-medium text-zinc-800 hover:text-red-600 transition"
                          >
                            {item}
                          </button>

                          {!selecting && (
                            <button
                              onClick={() => removeFromHistory(item)}
                              aria-label={`Excluir "${item}" do histórico`}
                              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 transition"
                            >
                              <X size={16} />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {selecting && selected.length > 0 && (
                    <button
                      onClick={clearSelected}
                      className="mt-4 w-full rounded-2xl bg-red-600 py-3 text-sm font-bold text-white hover:bg-red-700 transition"
                    >
                      Limpar selecionados ({selected.length})
                    </button>
                  )}

                  <p className="px-4 mt-3 text-xs leading-5 text-zinc-500">
                    Excluir um termo faz a Inteligência parar de levá-lo em
                    conta nas recomendações.
                  </p>
                </>
              ) : (
                <p className="px-4 mt-3 text-sm text-zinc-500">
                  Suas pesquisas vão aparecer aqui.
                </p>
              )}
            </section>

            {/* RECOMENDADO COM BASE NO HISTÓRICO */}
            {!showAllHistory && (
              <section className="mt-10">
                <div className="px-4">
                  <span className="text-zinc-500 text-sm">
                    INTELIGÊNCIA VENTORA
                  </span>
                  <h2 className="flex items-center gap-2 text-3xl font-black mt-1">
                    <Sparkles size={24} className="text-red-600" />
                    Recomendado para você
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    Com base no seu histórico de pesquisa.
                  </p>
                </div>

                {recommendations.length > 0 ? (
                  <>
                    <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                      {recommendations
                        .slice(
                          0,
                          showAllRecommendations
                            ? recommendations.length
                            : 10
                        )
                        .map((product) => (
                          <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {recommendations.length > 10 && (
                      <div className="flex justify-center mt-6">
                        <button
                          onClick={() =>
                            setShowAllRecommendations(
                              (current) => !current
                            )
                          }
                          className="text-red-600 font-bold text-sm hover:underline transition"
                        >
                          {showAllRecommendations
                            ? "Ver menos"
                            : "+ ver mais"}
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="mt-6 rounded-[28px] border border-zinc-200 bg-white px-6 py-12 text-center shadow-sm">
                    <Sparkles size={28} className="mx-auto text-zinc-300" />
                    <p className="mt-4 font-bold text-zinc-800">
                      Sem recomendações por enquanto
                    </p>
                    <p className="mt-1 text-sm text-zinc-500">
                      Faz uma busca que a Inteligência começa a aprender com
                      você.
                    </p>
                  </div>
                )}
              </section>
            )}

            {/* O QUE A VENTORA PESQUISARIA? */}
            {!showAllHistory && ventoraSuggestions.length > 0 && (
              <section className="mt-10">
                <div className="px-4">
                  <span className="text-zinc-500 text-sm">
                    INTELIGÊNCIA VENTORA
                  </span>
                  <h2 className="flex items-center gap-2 text-3xl font-black mt-1">
                    <Sparkles size={24} className="text-red-600" />O que a
                    Ventora pesquisaria?
                  </h2>
                  <p className="mt-1 text-sm text-zinc-500">
                    A Inteligência junta o seu histórico com o que está em
                    alta e sugere o que ela buscaria no seu lugar. Tocar
                    numa sugestão faz a busca de verdade.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 px-4">
                  {ventoraSuggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => runSearch(suggestion)}
                      className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700 hover:bg-red-100 transition"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        )}
      </div>
    </div>
  );
}
