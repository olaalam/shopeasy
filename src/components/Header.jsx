import { Heart, ShoppingCart, User, Search, ChevronDown } from "lucide-react";
import { useFavorites } from "@/context/FavoritesContext";
import { useNavigate, useLocation } from "react-router-dom";
import { Input } from "@/components/ui/input";
import LoginDialog from "@/components/Login";
import { useState, useRef, useEffect, useMemo } from "react";
import { useCart } from "@/context/CartContext";
import { useProducts } from "@/context/ProductsContext";   // أضفت ده
import { toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

export default function Header({ user }) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { favorites } = useFavorites();
  const { totalCount } = useCart();
  const navigate = useNavigate();   // موجود هنا
  const location = useLocation();
  const storedUser = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");
  const isLoggedIn = Boolean(token);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef();

  const handleProtectedNavigation = (path) => {
    if (!token) {
      toast.warning("You must login or signup!", { position: "top-right" });
      setLoginOpen(true);
    } else {
      navigate(path);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setDropdownOpen(false);
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const getDashboardPath = () => "/dashboard";

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // ================== SearchSuggestions داخل الـ Header (يقدر يستخدم navigate) ==================
  const SearchSuggestions = ({ query, onSelect }) => {
    const { allProducts } = useProducts();

    const suggestions = useMemo(() => {
      if (!query || query.trim().length < 2) return [];
      const q = query.trim().toLowerCase();
      return allProducts
        .filter(p => p.title?.toLowerCase().includes(q))
        .slice(0, 6);
    }, [query, allProducts]);

    if (!query || query.trim().length < 2) return null;

    if (suggestions.length === 0) {
      return (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4 z-50">
          <p className="text-sm text-gray-500">لا توجد نتائج لـ "{query}"</p>
        </div>
      );
    }

    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden z-50 max-h-96 overflow-y-auto">
        {suggestions.map((product) => (
          <div
            key={product.productid}
            onClick={() => {
              navigate(`/product/${product.productid}`);  // شغال دلوقتي 100%
              onSelect();
            }}
            className="flex items-center gap-3 px-4 py-3 hover:bg-gray-50 cursor-pointer transition"
          >
            <img
              src={Array.isArray(product.img) && product.img.length > 0 ? product.img[0] : "/placeholder.jpg"}
              alt={product.title}
              className="w-12 h-12 object-cover rounded-md bg-gray-100"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{product.title}</p>
              <p className="text-xs text-gray-500">₹{product.price}</p>
              {product.discount_percent > 0 && (
                <p className="text-xs text-green-600 font-medium">
                  -{product.discount_percent}%
                </p>
              )}
            </div>
          </div>
        ))}

        <div
          onClick={() => {
            navigate(`/search?q=${encodeURIComponent(query)}`);
            onSelect();
          }}
          className="px-4 py-3 text-center text-sm text-primary hover:bg-gray-50 cursor-pointer font-medium border-t"
        >
          عرض كل النتائج ({allProducts.filter(p => 
            p.title?.toLowerCase().includes(query.toLowerCase())
          ).length})
        </div>
      </div>
    );
  };
  // ====================================================================

  return (
    <>
      <header className="w-full border-b border-gray-200 bg-white">
        <div className="container mx-auto flex items-center justify-between py-4 px-4 md:px-8">
          {/* Logo */}
          <div onClick={() => navigate("/")} className="text-2xl font-semibold text-primary cursor-pointer">
            Shop<span className="text-black">Easy</span>
          </div>

          {/* Search Input */}
          <div className="flex-1 max-w-lg mx-6 relative">
            <form onSubmit={(e) => { e.preventDefault(); navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`); }} className="relative">
              <Input
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="border-primary focus-visible:ring-primary rounded-full px-4 pr-12 py-2 w-full"
                autoComplete="off"
              />
              <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary/80 transition">
                <Search size={20} />
              </button>
            </form>

            {/* Autocomplete */}
            {searchQuery.trim().length > 1 && (
              <SearchSuggestions query={searchQuery.trim()} onSelect={() => setSearchQuery("")} />
            )}
          </div>

          {/* Right Section - باقي الكود زي ما هو */}
          {!isLoggedIn ? (
            <div className="flex items-center gap-6">
              <button onClick={() => setLoginOpen(true)} className="flex items-center gap-1 text-gray-700 hover:text-primary">
                <User size={20} />
                <span className="hidden md:inline text-sm">Login</span>
              </button>
              <div className="relative cursor-pointer" onClick={() => handleProtectedNavigation("/favorites")}>
                <Heart size={22} className="text-primary hover:fill-red-500 transition-all" />
                {favorites.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">{favorites.length}</span>}
              </div>
              <div className="relative cursor-pointer" onClick={() => handleProtectedNavigation("/cart")}>
                <ShoppingCart size={22} className="text-primary hover:fill-primary transition-all" />
                {totalCount > 0 && <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">{totalCount}</span>}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-6">
              <div className="relative cursor-pointer" onClick={() => navigate("/favorites")}>
                <Heart size={22} className="text-primary hover:fill-red-500 transition-all" />
                {favorites.length > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">{favorites.length}</span>}
              </div>
              <div className="relative cursor-pointer" onClick={() => navigate("/cart")}>
                <ShoppingCart size={22} className="text-primary hover:fill-primary transition-all" />
                {totalCount > 0 && <span className="absolute -top-2 -right-2 bg-green-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">{totalCount}</span>}
              </div>
              <div className="relative" ref={dropdownRef}>
                <button onClick={() => setDropdownOpen(!dropdownOpen)} className="flex items-center gap-1 text-gray-700 hover:text-primary">
                  Hello, {storedUser?.user?.first_name || "User"} <ChevronDown size={16} />
                </button>
                {dropdownOpen && (
                  <ul className="absolute right-0 mt-2 w-32 bg-white border border-gray-200 rounded-md shadow-md text-sm z-[9999]">
                    <li onClick={() => { navigate(getDashboardPath()); setDropdownOpen(false); }} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Profile</li>
                    <li onClick={handleLogout} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">Logout</li>
                  </ul>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      <LoginDialog open={loginOpen} onOpenChange={setLoginOpen} />
    </>
  );
}