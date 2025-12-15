// src/context/ProductsContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { useGet } from "@/Hooks/useGet";

const ProductsContext = createContext();

export const ProductsProvider = ({ children }) => {
  const { data, loading, error } = useGet("/api/products");
  const allProducts = data?.products || [];

  return (
    <ProductsContext.Provider value={{ allProducts, loading, error }}>
      {children}
    </ProductsContext.Provider>
  );
};

export const useProducts = () => useContext(ProductsContext);