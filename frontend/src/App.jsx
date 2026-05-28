import Navbar from "./components/layout/Navbar";
import HeroSection from "./components/home/HeroSection";
import ProgressCard from "./components/home/ProgressCard";
import CategoriesSection from "./components/home/CategoriesSection";
import FlashSalesSection from "./components/home/FlashSalesSection";

export default function App() {

  return (

    <div className="
      min-h-screen
      bg-[#f5f5f7]
      text-zinc-900
      pb-32
    ">

      <Navbar />

      <HeroSection />

      <ProgressCard />

      <CategoriesSection />

      <FlashSalesSection />

    </div>

  );

}