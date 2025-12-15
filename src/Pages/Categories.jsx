import React, { useRef, useEffect } from "react";
import { useGet } from "@/Hooks/useGet";   // 🟢 إضافة useGet
import { useNavigate } from "react-router-dom";

const CategoryItem = ({ name, imgSrc, onClick }) => (
  <button
    onClick={onClick}
    className="flex flex-col items-center justify-start min-w-[100px] flex-shrink-0 focus:outline-none group snap-start"
  >
    <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px] md:w-[150px] md:h-[150px] rounded-full overflow-hidden mb-2 shadow-md transition-shadow group-hover:shadow-lg group-focus:ring-2 group-focus:ring-offset-2 group-focus:ring-gray-300">
      <img
        src={imgSrc}
        alt={name}
        className="object-cover w-full h-full transform transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <span className="text-sm sm:text-base font-medium text-gray-800 group-hover:text-primary transition-colors whitespace-nowrap">
      {name}
    </span>
  </button>
);

const CategoriesSection = () => {
  const scrollRef = useRef(null);
  const navigate = useNavigate();

  // 🟢 جلب البيانات من API (بدون توكن)
  const { data, loading, error } = useGet("/api/categories",{auth:false});

  // نضمن وجود الداتا بشكل آمن
  const categories = Array.isArray(data) ? data : [];

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scrollStep = 166;
    const intervalTime = 2000;

    let currentScroll = 0;
    let direction = 1;

    const autoScroll = () => {
      if (!scrollContainer) return;

      currentScroll = scrollContainer.scrollLeft + scrollStep * direction;

      if (
        currentScroll + scrollContainer.clientWidth >=
        scrollContainer.scrollWidth
      ) {
        direction = -1;
        currentScroll =
          scrollContainer.scrollWidth - scrollContainer.clientWidth;
      } else if (currentScroll <= 0) {
        direction = 1;
        currentScroll = 0;
      }

      scrollContainer.scrollLeft = currentScroll;
    };

    const scrollInterval = setInterval(autoScroll, intervalTime);

    return () => clearInterval(scrollInterval);
  }, []);

  const handleCategoryClick = (categoryId) => {
    navigate(`/products/category/${categoryId}`);
  };

  return (
    <section className="py-12">
      <h2 className="text-2xl font-bold mb-4 text-gray-900">Categories</h2>

      {/* حالات التحميل */}
      {loading && <p className="text-gray-500">Loading categories...</p>}
      {error && <p className="text-red-500">Failed to load categories 😢</p>}

      {!loading && !error && (
        <div className="relative">
          <div
            ref={scrollRef}
            className="flex space-x-4 md:space-x-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
          >
            {categories.map((category) => (
<CategoryItem
  key={category.categoryid}
  name={category.name}
  imgSrc={category.img?.[0]}
onClick={() => handleCategoryClick(category.categoryid)}
/>

            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default CategoriesSection;
