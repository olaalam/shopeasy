import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useGet } from "@/Hooks/useGet";
import Loader from "@/components/Loader";

const ShopSection = () => {
  const navigate = useNavigate();

  // 🔥 جلب الكاتيجوريز من الباك
  const { data, loading, error } = useGet("/api/categories", { auth: false });

  const categories = Array.isArray(data)
    ? data.slice(0, 4) // نجيب كام category بس
    : [];

  if (loading) return <Loader />;
  if (error) return null;

  return (
    <section className="py-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[500px]">
          {categories.map((category, index) => (
            <Card
              key={category.categoryid}
              onClick={() =>
                navigate(`/products/category/${category.categoryid}`)
              }
              className={`
                ${index === 0 ? "col-span-1 row-span-1 md:row-span-2" : ""}
                ${index === 3 ? "col-span-1 md:col-span-2 row-span-1" : ""}
                overflow-hidden group cursor-pointer transition-all duration-500 border-0 rounded-2xl
              `}
            >
              <CardContent className="p-0 h-full relative">
                {/* الصورة */}
                <motion.div
                  initial={{ scale: 1, opacity: 1 }}
                  whileHover={{ scale: 0.9, opacity: 0.2 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0"
                >
                  <img
                    src={category.img?.[0]}
                    alt={category.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>

                {/* المحتوى */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileHover={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-light-green text-center"
                >
                  <h2 className="text-2xl text-gray-900 mb-2 font-semibold">
                    {category.name}
                  </h2>

                  {/* لو مفيش discount من الباك */}
                  <p className="text-sm text-white font-medium mb-3">
                    Shop now
                  </p>

                  <button className="flex items-center gap-1 text-gray-800 font-semibold hover:gap-2 transition-all duration-300 group/btn">
                    <span className="text-sm">Shop Now</span>
                    <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ShopSection;
