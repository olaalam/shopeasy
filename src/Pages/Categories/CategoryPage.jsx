// pages/CategoryPage.jsx
import React from "react";
import CategoryFilter from "./CategoryFilter";
import ProductCard from "../Product/ProductCard";
import { useGet } from "@/Hooks/useGet";

export default function CategoryPage() {
  const { data, loading, error } = useGet("/api/categories");

  // الريسبونس عندك عبارة عن Array مباشرة
  const categories = Array.isArray(data) ? data : [];

  return (
    <div className="flex min-h-screen bg-gray-50">
      
      {/* الفلتر */}
      <div className="w-80 sticky top-0 h-screen overflow-y-auto overflow-x-hidden bg-white border-r border-gray-200">
        <CategoryFilter categories={categories} />
      </div>

      {/* المحتوى */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Categories</h1>

          {loading && (
            <p className="text-center text-gray-500 py-10">Loading...</p>
          )}

          {error && (
            <p className="text-center text-red-500 py-10">
              Failed to load categories
            </p>
          )}

          {!loading && !error && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {categories.map((cat) => (
                <ProductCard
                  key={cat.categoryid}
                  product={{
                    id: cat.categoryid,
                    name: cat.name,
                    image: cat.img?.[0] ?? "https://via.placeholder.com/400",
                  }}
                  variant="ultra-minimal"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
