// Router.jsx
import { createBrowserRouter } from "react-router-dom";

// الموقع العام
import App from "./App";
import Home from "./Pages/Home";
import ProductDetails from "./Pages/Product/Details";
import Favourites from "./Pages/Favourites";
import Search from "./Pages/Search";
import CartPage from "./Pages/Cart/Cart";
import AboutUs from "./Pages/AboutUs";
import ContactUs from "./Pages/ContactUs";
import CategoryPage from "./Pages/Categories/CategoryPage";
import NotFound from "./components/NotFound";
import PaymentPage from "./Pages/Cart/PaymentPage";
import Products from "./Pages/Products";

// ✅ استيراد الصفحة الديناميكية الواحدة

// ✅ Protected Route Component
import ProtectedRoute from "./components/ProtectedRoute";
import DynamicDashboard from "./Pages/AdminDashboard/AdminPage";
import ProductsPage from "./Pages/ProductsPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      { index: true, element: <Home /> },
      { path: "product/:id", element: <ProductDetails /> },
      { path: "favorites", element: <Favourites /> },
      { path: "cart", element: <CartPage /> },
      { path: "search", element: <Search /> },
      { path: "about-us", element: <AboutUs /> },
      { path: "contact-us", element: <ContactUs /> },
      { path: "category", element: <CategoryPage /> },
      { path: "product", element: <Products /> },
      { path:"/products/category/:categoryId", element:<ProductsPage />},

      // ✅ Dashboard واحد لكل الـ roles
      {
        path: "/dashboard",
        element: (
          <ProtectedRoute>
            <DynamicDashboard />
          </ProtectedRoute>
        ),
      },

      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default router;