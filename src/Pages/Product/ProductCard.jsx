import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { Heart, ShoppingCart, Trash2, Pencil } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { usePost } from "@/Hooks/usePost";
import { toast } from "react-toastify";
import { useState } from "react";
import LoginDialog from "@/components/Login";

const ProductCard = ({ product, variant = "full", onDelete, onEdit }) => {
  const { addToCart, removeFromCart, cartItems } = useCart();
  const { favorites, addToFavorites, removeFromFavorites } = useFavorites();
  const navigate = useNavigate();

  const { loading: favLoading, error: favError, postData } = usePost();

  if (!product) return null;

  const isFavorite = favorites.some((item) => item.id === product.id);
  const isInCart = cartItems.some((item) => item.id === product.id);
const token = localStorage.getItem("token"); // أو تجيبيها من context
const [loginOpen, setLoginOpen] = useState(false);

const handleProtectedAction = (action) => {
  if (!token) {
    toast.warning("You must login or signup!", { position: "top-right" });
    setLoginOpen(true);
  } else {
    action(); // لو مسجل دخول، ننفذ أي function نمررها
  }
};

const handleFavoriteToggle = (e) => {
  e.stopPropagation();
  handleProtectedAction(async () => {
    try {
      await postData("/api/favlist", { productid: product.id });
      if (isFavorite) removeFromFavorites(product.id);
      else addToFavorites(product);
    } catch (error) {
      console.error("Fav API error:", error);
    }
  });
};

const handleCartToggle = (e) => {
  e.stopPropagation();
  handleProtectedAction(() => {
    if (isInCart) removeFromCart(product.id);
    else addToCart(product);
  });
};

  const handleCardClick = () => {
    if (variant !== "admin") {
      navigate(`/product/${product.id}`);
    }
  };

  const handleDelete = (e) => {
    e.stopPropagation();
    if (onDelete) onDelete(product.id);
  };

  // ===============================
  //  ADMIN VERSION
  // ===============================
  if (variant === "admin") {
    return (
      <div className="group relative bg-white rounded-2xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
        <div className="aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-4">
          <p className="text-sm text-gray-500 mb-1">
            {product.category || "Category"}
          </p>

          <p className="text-base font-semibold text-gray-900 mb-3">
            Code :
            <span className="text-gray-600 font-normal ml-1">
              {product.code || "N/A"}
            </span>
          </p>

          <div className="flex items-center justify-between">
            <div className="bg-emerald-100 text-emerald-700 px-4 py-1.5 rounded-md font-medium text-sm">
              Stock : {product.stock || 0}
            </div>

            <div className="flex items-center gap-2">
 

              {/* DELETE BUTTON */}
              <button
                onClick={handleDelete}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <Trash2 className="w-5 h-5 text-gray-400 hover:text-red-500 transition-colors" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ===============================
  //  MINIMAL VERSION
  // ===============================
  if (variant === "minimal") {
    return (
      <div
        className="group relative bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer"
        onClick={handleCardClick}
      >
        {product.discount && (
          <div className="absolute top-3 left-3 z-10 bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full">
            {product.discount}
          </div>
        )}

        <div className="aspect-square overflow-hidden bg-gray-50">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
        </div>

        <div className="p-4 text-center">
          <p className="text-sm text-gray-600 mb-1">
            {product.category || "Item"}
          </p>

          <h3 className="font-medium text-gray-900 line-clamp-2 mb-2">
            {product.name}
          </h3>

          <div className="flex justify-center gap-0.5 mb-2">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`text-sm ${
                  i < (product.rating || 4)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }`}
              >
                ★
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 mt-2">
            <span className="text-lg font-bold text-primary">
              EGP {product.discountedPrice}
            </span>

            {product.originalPrice && (
              <span className="text-sm line-through text-gray-500">
                EGP {product.originalPrice}
              </span>
            )}
          </div>

          <button className="w-full bg-teal-600 text-white font-medium py-2.5 rounded-lg hover:bg-teal-700 transition-colors text-sm">
            Select options
          </button>
        </div>
      </div>
    );
  }

  // ===============================
  //  ULTRA MINIMAL VERSION
  // ===============================
  if (variant === "ultra-minimal") {
    return (
      <div className="group cursor-pointer" onClick={handleCardClick}>
        <div className="aspect-square overflow-hidden bg-gray-100 rounded-xl mb-3">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <p className="text-center text-sm text-gray-700 line-clamp-2">
          {product.name}
        </p>
      </div>
    );
  }

  // ===============================
  //  DEFAULT (FULL)
  // ===============================
  return (
    <div
      className="group relative bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="aspect-square overflow-hidden bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-gray-900 line-clamp-1">
          {product.name}
        </h3>

        <p className="text-sm text-gray-600 mt-1 line-clamp-2 flex-grow">
          {product.description}
        </p>

        <div className="flex items-center gap-1 mt-2">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`text-xs ${
                i < (product.rating || 4)
                  ? "text-yellow-400"
                  : "text-gray-300"
              }`}
            >
              ★
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold text-primary">
            {product.price} EGP
          </span>
        </div>

        <div className="flex gap-3 items-center mt-4 pt-2 border-t border-gray-100">
          <button
            onClick={handleFavoriteToggle}
            className={`p-2 rounded-full transition-all ${
              isFavorite
                ? "bg-red-100 text-red-600 hover:bg-red-200"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Heart size={18} className={isFavorite ? "fill-current" : ""} />
          </button>

          <button
            onClick={handleCartToggle}
            className={`p-2 rounded-full transition-all ${
              isInCart
                ? "bg-primary text-white hover:bg-teal-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <ShoppingCart
              size={18}
              className={isInCart ? "fill-current" : ""}
            />
          </button>
        </div>
      </div>
            <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
      
    </div>
    
  );
};

export default ProductCard;
