import { useState } from "react";
import axios from "axios";

export function usePatch() {
  const baseUrl = import.meta.env.VITE_API_BASE_URL;
  const token = localStorage.getItem("token");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [data, setData] = useState(null);

  const patchData = async (endpoint, body) => {
    setLoading(true);
    setError(null);

    try {
      const res = await axios.patch(baseUrl + endpoint, body, {
        headers: {
          Authorization: token ? `Bearer ${token}` : "",
        },
      });

      setData(res.data);
      return res.data;
    } catch (err) {
      setError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { patchData, loading, error, data };
}
