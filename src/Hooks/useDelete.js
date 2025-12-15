// src/hooks/useDelete.js
import { useState } from "react";
import axios from "axios";

export function useDelete() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const deleteItem = async (endpoint, body = {}) => {
    try {
      setLoading(true);
      setError(null);

      const token = localStorage.getItem("token");

      const response = await axios.delete(`${baseUrl}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        data: body, // ←← أهم جزء
      });

      setLoading(false);
      return response.data;
    } catch (err) {
      const message = err.response?.data?.message || err.message || "Error deleting";
      const errorObj = new Error(message);
      setError(errorObj);
      setLoading(false);
      throw errorObj;
    }
  };

  return { deleteItem, loading, error };
}

