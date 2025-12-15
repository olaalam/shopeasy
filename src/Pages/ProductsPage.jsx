import React, { useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useGet } from "@/Hooks/useGet";
import Loader from "@/components/Loader";

const ProductsPage = () => {
  const { categoryId } = useParams();
  const navigate = useNavigate();

  const { data, loading, error } = useGet("/api/products", { auth: false });

  const products = Array.isArray(data?.products)
    ? data.products
    : [];

  const filteredProducts = useMemo(() => {
    return products.filter(
      (product) => Number(product.categoryid) === Number(categoryId)
    );
  }, [products, categoryId]);

  if (loading) return <Loader />;
  if (error) return <p>Error loading products</p>;

  return (
    <section className="py-8">
      <h2 className="text-2xl font-bold mb-6">
        {filteredProducts[0]?.name || "Products"}
      </h2>

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500">No products in this category</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.productid}
              onClick={() => navigate(`/product/${product.productid}`)}
              className="border rounded-lg p-4 hover:shadow-md transition cursor-pointer"
            >
              <img
                src={product.img?.[0]}
                alt={product.title}
                className="h-40 w-full object-cover mb-2"
              />
              <h3 className="font-medium">{product.title}</h3>
              <p className="text-sm text-gray-600">
                {product.price} EGP
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default ProductsPage;
