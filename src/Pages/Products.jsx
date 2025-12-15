import { useCart } from "@/context/CartContext";
import ProductCard from "./Product/ProductCard";
import { useGet } from "@/Hooks/useGet";
import Loader from "@/components/Loader";

const ProductsPage = ({ title = "All Products" }) => {
  const { totalCount } = useCart();

  const { data, loading, error } = useGet("/api/products");

  const products = data?.products || [];

  return (
    <div className="py-12">
      {/* 🔵 الهيدر */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-gray-900 border-b-2 border-teal-600 inline-block pb-1">
          {title}
        </h2>

        <div className="text-primary font-bold">
          Cart Items: <span>{totalCount}</span>
        </div>
      </div>

      {/* 🟢 Loading */}
      {loading && (
        <Loader/>
      )}

      {/* 🔴 Error */}
      {error && (
        <p className="text-center text-red-600 py-6">
          Failed to load products.
        </p>
      )}

      {/* 🟣 Products */}
      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {products.map((p) => (
            <ProductCard
              key={p.productid}
              product={{
                id: p.productid,
                name: p.title,
                description: p.p_description,
                image:
                  Array.isArray(p.img) && p.img.length > 0
                    ? p.img[0]
                    : "https://via.placeholder.com/400",
                price: Number(p.price),
                discount: `${p.discount_percent || 0}%`,
                rating: p.rating || 4,
                category: p.name,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;
