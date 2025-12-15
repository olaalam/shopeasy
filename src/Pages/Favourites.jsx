import {
  Star,
  ShoppingCart,
  Trash2,
  Edit,
  Share2,
  MoreVertical,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import ConfirmDeleteDialog from "@/components/ConfirmDeleteDialog";
import { toast } from "react-toastify";
import { useGet } from "@/Hooks/useGet";
import { useFavorites } from "@/context/FavoritesContext";
import { usePost } from "@/Hooks/usePost"; // ← مهم
import Loader from "@/components/Loader";
import { useDelete } from "@/Hooks/useDelete";

export default function Favorites() {
  const navigate = useNavigate();
const { deleteItem, loading: deleteLoading } = useDelete();

  const { removeFromFavorites } = useFavorites();

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  // GET Favorites
  const { data: favorites, isLoading, error, refetch } = useGet("/api/favlist/", {
    auth: true,
    useCache: false,
  });

  const { postData, loading: apiLoading } = usePost();

  // حذف عنصر واحد
  const handleSingleDelete = (productid) => {
    setItemToDelete(productid);
    setConfirmOpen(true);
  };

const confirmDelete = async () => {
  try {
    await deleteItem("/api/favlist/remove", {
      productid: itemToDelete,
    }); // DELETE with body

    removeFromFavorites(itemToDelete);

    toast.success("Item removed from favorites!");
    refetch();
    setConfirmOpen(false);
    setItemToDelete(null);
  } catch (err) {
    toast.error("Failed to remove item.");
    console.error(err);
  }
};



  // حذف الكل
  const handleDeleteAll = async () => {
    const favList = favorites?.list || [];
    if (!favList.length) return;

    try {
      for (const item of favList) {
        await deleteItem("/api/favlist", { productid: item.productid });
        removeFromFavorites(item.productid);
      }

      toast.success("All favorites removed!");
      refetch();
    } catch {
      toast.error("Failed to delete all favorites.");
    }
  };

  if (isLoading || apiLoading) return <Loader />;

  if (error)
    return (
      <p className="text-center py-10 text-red-500">
        Failed to load favorites: {error.message}
      </p>
    );

  const favList = favorites?.list || [];

  if (favList.length === 0)
    return (
      <div className="container mx-auto py-10 text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Favourite</h1>
        <p className="text-gray-500">No items in your favorites yet.</p>
      </div>
    );

  return (
    <div className="container m-auto p-8 shadow-2xl border border-gray-200 rounded-lg bg-white w-[90%] my-10">
      
      <ConfirmDeleteDialog
        open={confirmOpen}
        onClose={setConfirmOpen}
        onConfirm={confirmDelete}
        title="Delete Favorite"
        message="Are you sure you want to remove this item?"
      />

      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-secondary">Favourite</h1>

        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-1 px-3 py-1 border rounded-md hover:bg-gray-50 transition-colors"
          >
            <MoreVertical size={18} />
            <span>More</span>
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg border z-50">
              <ul className="py-1">
                <li>
                  <button
                    onClick={handleDeleteAll}
                    className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2"
                  >
                    <Trash2 size={16} />
                    Delete All
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Products */}
      <div className="flex overflow-x-auto gap-6 pb-4">
        {favList.map((product) => {
          const originalPrice = Number(product.price);
          const discount = Number(product.discount_percent);
          const discountedPrice = originalPrice - (originalPrice * discount) / 100;

          return (
            <div
              key={product.productid}
              className="relative flex-shrink-0 w-[220px] p-3 bg-white rounded-lg border hover:shadow-md cursor-pointer"
              onClick={() => navigate(`/product/${product.productid}`)}
            >
              <div className="absolute top-4 left-4 bg-orange-500 text-white text-xs px-2 py-1 rounded">
                {discount > 0 ? `${discount}% off` : "No Discount"}
              </div>

              <div className="h-40 mb-3 rounded-lg overflow-hidden">
                <img
                  src={product.img?.[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="text-xs text-gray-500">Category #{product.categoryid}</p>

              <p className="text-sm font-semibold text-gray-800 line-clamp-1 mt-1">
                {product.title}
              </p>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm font-bold text-gray-900">
                  {discount > 0 ? discountedPrice.toFixed(2) : originalPrice} $
                </span>

                {discount > 0 && (
                  <span className="text-xs text-gray-500 line-through">
                    {originalPrice} $
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button className="flex-1 bg-teal-600 text-white text-xs font-medium py-2 rounded-md hover:bg-teal-700 flex items-center justify-center gap-1">
                  <ShoppingCart size={14} />
                  Add to Cart
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSingleDelete(product.productid);
                  }}
                  className="p-2 text-red-500 hover:bg-red-50 rounded-md"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

