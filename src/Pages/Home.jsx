import React, { useState, useEffect } from "react";
import Hero from "./Hero";
import Categories from "./Categories";
import DealsOfTheDay from "./Deals";
import CategoriesSection from "./GridSection";
import ProductTabsHeader from "./Arrival";
import { ArrowUp } from "lucide-react";

export default function Home() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const handleDotClick = (index) => {
    setActiveIndex(index);
  };

  // ========================
  // scroll event to show/hide button
  // ========================
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) setShowScrollTop(true);
      else setShowScrollTop(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full md:max-w-[1400px] mx-auto p-4 md:px-8 lg:px-20 relative">
      <Hero
        activeIndex={activeIndex}
        handleDotClick={handleDotClick}
        totalDots={3}
      />
      <Categories />
      <DealsOfTheDay />
      <CategoriesSection />
      <ProductTabsHeader />

      {/* ===================== */}
      {/* SCROLL TO TOP BUTTON */}
      {/* ===================== */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 p-3 rounded-full bg-teal-600 text-white shadow-lg hover:bg-teal-700 transition-colors z-50"
        >
          <ArrowUp size={20} />
        </button>
      )}
    </div>
  );
}
