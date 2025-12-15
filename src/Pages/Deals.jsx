import { useCart } from "@/context/CartContext";
import ProductCard from "./Product/ProductCard";
import { useGet } from "@/Hooks/useGet";
import { useNavigate } from "react-router-dom";
import Loader from "@/components/Loader";

const DealsOfTheDay = ({ title = "Deals Of The Day" }) => {
  const { totalCount } = useCart();
  const navigate = useNavigate();

  const { data, loading, error } = useGet("/api/products");

  const products = data?.products || [];

  // 🟢 نعرض فقط أول 10 منتجات (صفين × 5 أعمدة)
  const limitedProducts = products.slice(0, 10);

  return (
    <div id="deals" className="py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 border-b-2 border-teal-600 inline-block pb-1">
          {title}
        </h2>

        <div className="text-primary font-bold">
          Cart Items: <span>{totalCount}</span>
        </div>
      </div>

      {loading && (
        <Loader/>
      )}

      {error && (
        <p className="text-center text-red-600 py-6">
          Failed to load products.
        </p>
      )}

      {!loading && !error && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {limitedProducts.map((p) => (
              <ProductCard
                key={p.productid}
product={{
  id: p.productid,
  name: p.title,
  description: p.p_description,
  image: Array.isArray(p.img) && p.img.length > 0 ? p.img[0] : "",
  price: Number(p.price),       // ← أضفتها هنا
  discount: `${p.discount_percent || 0}%`,
  rating: p.rating || 4,
  category: p.name,
}}

              />
            ))}
          </div>

          {/* 🟣 زرار Show More */}
          <div className="flex justify-center mt-8">
            <button
              onClick={() => navigate("/product")}
              className="px-6 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-700 transition"
            >
              Show More
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default DealsOfTheDay;
