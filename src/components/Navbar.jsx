import React, { useState } from "react";
import { Menu, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const navigate = useNavigate();

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavigation = (tab, path) => {
    setActiveTab(tab);
    setIsOpen(false);
    navigate(path);
  };

  // إغلاق القائمة لما نضغط خارجها
  const handleClickOutside = (e) => {
    if (!e.target.closest(".hamburger-menu")) {
      setIsOpen(false);
    }
  };
  const handleCategoriesClick = () => {
    setActiveTab("categories");
    setIsOpen(false);
    navigate("/category");
  };

  React.useEffect(() => {
    if (isOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isOpen]);

  return (
    <>
      <nav className="bg-primary text-white relative py-2 md:p-0" onClick={handleClickOutside}>
        <div className="w-full md:max-w-[1400px] mx-auto p-10  md:px-6 py-3 flex justify-center relative">
          {/* زر الهامبرغر - موجود على الكل (desktop + mobile) */}
<button
  onClick={toggleMenu}
  className="
    absolute 
    top-1/2 -translate-y-1/2 
    left-1/2 -translate-x-1/2 
    md:left-6 md:translate-x-0 
    flex items-center gap-2 
    text-white hover:text-gray-200 
    hamburger-menu
    z-30 /* عشان يبقى فوق كل حاجة */
  "
>
  <Menu size={28} /> {/* كبرت الآيقونة شوية عشان تبقى أوضح في النص */}
</button>

          {/* الروابط الأفقية - تظهر فقط على desktop */}
          <ul className="hidden md:flex gap-8 font-semibold text-white">
            <li
              onClick={() => handleNavigation("home", "/")}
              className={`hover:text-gray-200 cursor-pointer ${
                activeTab === "home" ? "text-emerald-300 border-b-2 border-emerald-300" : ""
              }`}
            >
              Home
            </li>
            <li
              onClick={() => handleNavigation("products", "/product")}
              className={`hover:text-gray-200 cursor-pointer ${
                activeTab === "products" ? "text-emerald-300 border-b-2 border-emerald-300" : ""
              }`}
            >
              Products
            </li>
            <li
              onClick={() => handleNavigation("categories", "/category")}
              className={`hover:text-gray-200 cursor-pointer flex items-center gap-1 ${
                activeTab === "categories" ? "text-emerald-300 border-b-2 border-emerald-300" : ""
              }`}
            >
              Categories <ChevronDown size={16} />
            </li>
            <li
              onClick={() => handleNavigation("about", "/about-us")}
              className={`hover:text-gray-200 cursor-pointer ${
                activeTab === "about" ? "text-emerald-300 border-b-2 border-emerald-300" : ""
              }`}
            >
              About Us
            </li>
            <li
              onClick={() => handleNavigation("contact", "/contact-us")}
              className={`hover:text-gray-200 cursor-pointer ${
                activeTab === "contact" ? "text-emerald-300 border-b-2 border-emerald-300" : ""
              }`}
            >
              Contact Us
            </li>
          </ul>
        </div>

        {/* الـ Dropdown اللي بيظهر عند الضغط على الـ 3 شرط - على desktop و mobile */}
        {isOpen && (
          <div className="absolute bg-white text-gray-800 shadow-lg rounded-md left-6 top-16 z-20 hamburger-menu">
            {/* على desktop: بس العنصر ده */}
            <div className="hidden md:block">
              <ul className="py-2">
                <li onClick={handleCategoriesClick} className="px-8 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-600">
                  Shopping by categories
                </li>
              </ul>
            </div>

            {/* على mobile: القائمة الكاملة */}
            <div className="md:hidden w-64">
              <ul className="flex flex-col py-2">
                <li onClick={() => handleNavigation("home", "/")} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Home
                </li>
                <li onClick={() => handleNavigation("products", "/product")} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Products
                </li>
                <li onClick={() => handleNavigation("categories", "/category")} className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center justify-between">
                  Categories <ChevronDown size={16} className="text-gray-600" />
                </li>
                <li onClick={handleCategoriesClick} className="px-8 py-2 hover:bg-gray-100 cursor-pointer text-sm text-gray-600">
                  Shopping by categories
                </li>
                <li onClick={() => handleNavigation("about", "/about-us")} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  About Us
                </li>
                <li onClick={() => handleNavigation("contact", "/contact-us")} className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                  Contact Us
                </li>
              </ul>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}