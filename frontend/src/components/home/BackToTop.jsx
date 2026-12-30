import { useEffect, useState } from "react";

export default function BackToTop() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
     className="fixed bottom-24 lg:bottom-6 right-6 z-50 w-12 h-12 rounded-full bg-zinc-900 text-white text-xl shadow-xl hover:bg-zinc-700 transition"
      aria-label="Voltar para cima"
    >
      ↑
    </button>
  );
}