// components/CategoryFilter.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function CategoryFilter({ categories = [] }) {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryId) => {
    navigate(`/products/category/${categoryId}`);
  };

  return (
    <div className="w-80 bg-gray-50 border-r border-gray-200 h-screen sticky top-0 overflow-x-hidden overflow-y-auto max-h-[90vh] scrollbar-width-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Category
        </h2>

        <div className="space-y-2">
          {categories.map((cat) => (
            <Button
              key={cat.categoryid}
              variant="ghost"
              onClick={() => handleCategoryClick(cat.categoryid)}
              className="w-full justify-start text-lg text-gray-700 hover:text-teal-600 hover:bg-gray-100 rounded-lg transition"
            >
              {cat.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
