// main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import "./index.css";
import {  FavoritesProvider } from "./context/FavoritesContext.jsx"; // أضيفي هذا
import { CartProvider } from "./context/CartContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ProductsProvider } from "./context/ProductsContext";
ReactDOM.createRoot(document.getElementById("root")).render(
    <FavoritesProvider>
      <CartProvider>
        <ProductsProvider>
        <RouterProvider router={router} />

             <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      </ProductsProvider>
      </CartProvider>
    </FavoritesProvider>
);