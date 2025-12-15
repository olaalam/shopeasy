// Pages/Product/Details.jsx
import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Facebook, Linkedin, Twitter, Heart, ShoppingCart } from "lucide-react";

import ProductDetailsHeader from "./ProductDetailsHeader";
import ProductTabs from "./ProductTabs";

import { useFavorites } from "@/context/FavoritesContext";
import { useCart } from "@/context/CartContext";

import { useGet } from "@/Hooks/useGet";
import { usePost } from "@/Hooks/usePost";

import Loader from "@/components/Loader";
import LoginDialog from "@/components/Login"; // تأكدي إنه موجود عندك

const ProductDetails = () => {
  const { id } = useParams();

  // ============= ALWAYS CALL HOOKS AT TOP =============
  const { data, loading, error } = useGet(`/api/products/${id}`);
  const { addToFavorites, removeFromFavorites, isFavorite } = useFavorites();
  const { addToCart, cartItems } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [openLoginDialog, setOpenLoginDialog] = useState(false); // جديد بس

  const { loading: favLoading, postData } = usePost();
  const navigate = useNavigate();

  // ============= SAFE PRODUCT DATA =============
  const product = data?.product;

  // ============= CONDITIONAL RENDERING (AFTER HOOKS) =============
  if (loading) return <Loader />;
  if (error) return <div>Error loading product</div>;
  if (!product) return <div>Product not found</div>;

  // ============= PRODUCT DETAILS MAPPED =============
  const productDetails = {
    id: product.productid,
    name: product.title,
    description: product.p_description,
    price: parseFloat(product.price),
    stock: product.stock,
    images: product.img,
    code: `PROD${product.productid}`,
    rating: 4.5,
    reviewCount: 150,
  };

  const alreadyInFavorites = isFavorite(productDetails.id);
  const alreadyInCart = cartItems.some((item) => item.id === productDetails.id);

  // === الجزء الجديد بس: نشوف التوكن من localStorage ===
  const token = localStorage.getItem("token"); // أو "authToken" لو بتحفظيه باسم تاني

  const requireLogin = (callback) => {
    if (!token) {
      setOpenLoginDialog(true);
    } else {
      callback();
    }
  };
  // === انتهى الجزء الجديد ===

  const handleFavoriteToggle = async (e) => {
    e.stopPropagation();

    requireLogin(async () => {
      try {
        await postData("/api/favlist", { productid: product.productid });
        if (alreadyInFavorites) {
          removeFromFavorites(productDetails.id);
        } else {
          addToFavorites(productDetails);
        }
      } catch (error) {
        console.error("Fav API error:", error);
      }
    });
  };

  const handleAddToCart = (e) => {
    e.stopPropagation();

    requireLogin(() => {
      if (alreadyInCart) {
        navigate("/cart"); // أو removeFromCart لو عايزة
      } else {
        addToCart({ ...productDetails, quantity });
      }
    });
  };

  const handleQuantityChange = (action) => {
    if (action === "increment" && quantity < productDetails.stock) {
      setQuantity((prev) => prev + 1);
    } else if (action === "decrement" && quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  return (
    <>
      <ProductDetailsHeader />

      <div className="flex flex-col md:flex-row gap-6 p-4 max-w-5xl mx-auto">

        {/* ============= PRODUCT IMAGES ============= */}
        <div className="w-full md:w-[40%]">
          <img
            src={productDetails.images[0]}
            alt={productDetails.name}
            className="w-full h-[500px] object-cover rounded-lg shadow-sm"
          />

          <div className="flex gap-2 mt-3 overflow-x-auto">
            {productDetails.images.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`thumbnail ${index + 1}`}
                className="w-24 h-24 object-cover rounded-md cursor-pointer border hover:border-primary transition-all flex-shrink-0"
              />
            ))}
          </div>
        </div>

        {/* ============= PRODUCT DETAILS SECTION ============= */}
        <div className="w-full md:w-[60%] space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-secondary">{productDetails.name}</h2>

            <div className="flex items-center gap-2 mt-2">
              <span className="flex text-yellow-400">★★★★★</span>
              <span className="text-gray-600 text-sm">
                {productDetails.rating} ({productDetails.reviewCount} reviews)
              </span>
            </div>

            <div className="mt-3">
              <span className="text-2xl font-bold text-gray-800">
                ${productDetails.price}
              </span>
            </div>

            <p className="text-sm text-secondary mt-3 leading-relaxed">
              {productDetails.description}
            </p>
          </div>

          {/* Quantity + Favorite */}
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-md">
              <button
                className="px-3 py-1.5 text-gray-700 hover:bg-gray-100"
                onClick={() => handleQuantityChange("decrement")}
                disabled={quantity === 1}
              >
                -
              </button>

              <span className="px-5 py-1.5 font-medium">{quantity}</span>

              <button
                className="px-3 py-1.5 text-gray-700 hover:bg-gray-100"
                onClick={() => handleQuantityChange("increment")}
                disabled={quantity >= productDetails.stock}
              >
                +
              </button>
            </div>

            <button
              onClick={handleFavoriteToggle}
              className={`p-2.5 border rounded-full transition-all ${
                alreadyInFavorites
                  ? "bg-red-50 border-red-500 text-red-500"
                  : "border-gray-300 text-gray-500 hover:border-red-500 hover:text-red-500"
              }`}
            >
              <Heart size={22} className={alreadyInFavorites ? "fill-red-500" : ""} />
            </button>
          </div>

          {/* ADD TO CART + BUY */}
          <div className="flex gap-3">
            <button
              onClick={handleAddToCart}
              className={`px-4 py-3 rounded-md flex items-center gap-2 font-medium transition-all ${
                alreadyInCart
                  ? "bg-green-600 text-white"
                  : "bg-primary text-white hover:bg-teal-700"
              }`}
            >
              <ShoppingCart size={20} />
              {alreadyInCart ? "Added to Cart" : "Add to Cart"}
            </button>

            <button className="px-6 py-3 bg-black text-white rounded-md hover:bg-gray-800 font-medium">
              Buy Now
            </button>
          </div>

          {/* Stock */}
<p className="text-sm">
  <span className="font-medium">Availability:</span>{" "}
  <span
    className={
      productDetails.stock > 10
        ? "text-green-600"
        : productDetails.stock > 2
        ? "text-yellow-600"
        : "text-red-600"
    }
  >
    {productDetails.stock > 10
      ? "In stock"
      : productDetails.stock > 2
      ? `${productDetails.stock} in stock`
      : "Low stock"}
  </span>
</p>


          <hr />

          <div className="text-sm space-y-2">
            <p>
              <span className="font-medium">Code:</span>{" "}
              <span>{productDetails.code}</span>
            </p>

            <div className="flex items-center gap-3">
              <span className="font-medium">Share:</span>
              <Facebook size={18} className="text-blue-600" />
              <Twitter size={18} className="text-sky-500" />
              <Linkedin size={18} className="text-blue-700" />
            </div>
          </div>
        </div>
      </div>

      <ProductTabs
        description={productDetails.description}
        additionalInfo={["Material: N/A", "Warranty: 1 year"]}
        review="Great product!"
      />
      <LoginDialog
        open={openLoginDialog}
        onOpenChange={setOpenLoginDialog}
        redirectTo={window.location.pathname}
      />
    </>
  );
};

export default ProductDetails;
