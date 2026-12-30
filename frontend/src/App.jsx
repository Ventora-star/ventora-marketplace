import { useState } from "react";
import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/home/HeroSection";
import SeasonLeaderCard from "./components/home/SeasonLeaderCard";
import CategoriesSection from "./components/home/CategoriesSection";
import FlashSalesSection from "./components/home/FlashSalesSection";
import RecommendationsSection from "./components/home/RecommendationsSection";
import CartSection from "./components/home/CartSection";
import FavoritesSection from "./components/home/FavoritesSection";
import BackToTop from "./components/home/BackToTop";
import BottomNavBar from "./components/layout/BottomNavBar";
import ProfileScreen from "./components/profile/ProfileScreen";
import SearchScreen from "./components/search/SearchScreen";

export default function App() {

  const [showProfile, setShowProfile] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const [showSearch, setShowSearch] = useState(false);

  function handleBottomNav(key) {
    setActiveTab(key);

    if (key === "home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (key === "cart") {
      document
        .getElementById("carrinho")
        ?.scrollIntoView({ behavior: "smooth" });
    }

    // Lojas, Ranking e Configurações: as telas chegam uma por vez,
    // depois — o botão já deixa o estado ativo pronto para ligar.
  }

  return (

    <div
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-gradient-to-b
        from-white
        via-[#fafafa]
        to-[#f3f4f6]
        text-zinc-900
        pb-32
      "
    >

{/* PADRÃO VENTORA */}
<div
  className="
    absolute
    inset-0
    pointer-events-none
    opacity-[0.025]
  "
  style={{
    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 120 120'%3E%3Cpath d='M30 30 L60 90 L90 30' fill='none' stroke='%23dc2626' stroke-width='4' stroke-linecap='round'/%3E%3C/svg%3E")`,
    backgroundRepeat: "repeat",
    backgroundSize: "120px 120px",
    maskImage:
      "linear-gradient(to bottom, black 0%, black 30%, transparent 75%)",
    WebkitMaskImage:
      "linear-gradient(to bottom, black 0%, black 30%, transparent 75%)"
  }}
/>

      {/* GLOW ESQUERDO */}
      <div
        className="
          absolute
          top-32
          -left-72
          w-[700px]
          h-[700px]
          rounded-full
          bg-red-500/5
          blur-[180px]
          pointer-events-none
        "
      />

      {/* GLOW DIREITO */}
      <div
        className="
          absolute
          top-[600px]
          -right-72
          w-[700px]
          h-[700px]
          rounded-full
          bg-red-500/5
          blur-[180px]
          pointer-events-none
        "
      />

      {/* GLOW CENTRAL SUAVE */}
      <div
        className="
          absolute
          top-[1000px]
          left-1/2
          -translate-x-1/2
          w-[900px]
          h-[900px]
          rounded-full
          bg-red-500/[0.03]
          blur-[220px]
          pointer-events-none
        "
      />

      {/* Navbar */}
      <Navbar
        onProfileClick={() => setShowProfile(true)}
        onSearchClick={() => setShowSearch(true)}
      />

      {/* Conteúdo */}
      <div
        className="
          relative
          z-10
          max-w-[1280px]
          mx-auto
          px-8
        "
      >

        <HeroSection />

        <CategoriesSection />

        <SeasonLeaderCard />

        <FlashSalesSection />

<RecommendationsSection />

<CartSection />

<FavoritesSection />

      </div>

       {showProfile && (
         <ProfileScreen
           userId="e4caf553-e6fd-49da-9ebe-2c0fe6455264"
           onBack={() => setShowProfile(false)}
         />
       )}

       {showSearch && (
         <SearchScreen
           userId="e4caf553-e6fd-49da-9ebe-2c0fe6455264"
           onBack={() => setShowSearch(false)}
         />
       )}

       <BackToTop />

      <BottomNavBar active={activeTab} onNavigate={handleBottomNav} />

    </div>

  );

}
