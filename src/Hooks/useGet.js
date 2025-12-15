import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const cache = {};

export function useGet(initialEndpoint, { useCache = false, auth = false } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const baseUrl = import.meta.env.VITE_API_BASE_URL;

  const fetchData = useCallback(
    async (endpointOverride, force = false) => {
      // حدد الـ endpoint النهائي: إما override أو initialEndpoint
      let endpoint = endpointOverride ?? initialEndpoint;

      // 🛡️ الحماية الأساسية: لو مفيش endpoint صالح → متعملش أي request
      if (
        !endpoint ||
        typeof endpoint !== "string" ||
        endpoint.trim() === "" ||
        endpoint.includes("null") ||
        endpoint.includes("undefined")
      ) {
        console.warn("Invalid endpoint prevented:", endpoint);
        setData(null);
        setLoading(false);
        return null;
      }

      // لو في كاش ومش force → ارجع الكاش
      if (useCache && cache[endpoint] && !force) {
        setData(cache[endpoint]);
        setLoading(false);
        return cache[endpoint];
      }

      setLoading(true);
      setError(null);

      try {
        let headers = {};

        if (auth) {
          const token = localStorage.getItem("token");
          if (token) {
            headers.Authorization = `Bearer ${token}`;
          }
        }

        const response = await axios.get(`${baseUrl}${endpoint}`, { headers });

        setData(response.data);

        if (useCache) {
          cache[endpoint] = response.data;
        }

        return response.data;
      } catch (err) {
        const message = err.response?.data?.message || err.message || "Error occurred";
        const errorObj = new Error(message);
        setError(errorObj);
        throw errorObj;
      } finally {
        setLoading(false);
      }
    },
    [baseUrl, initialEndpoint, useCache, auth]
  );

  // شغل الـ fetch فقط لو initialEndpoint موجود وصالح
  useEffect(() => {
    if (initialEndpoint && typeof initialEndpoint === "string" && initialEndpoint.trim()) {
      fetchData();
    }
  }, [initialEndpoint, fetchData]);

  const clearCache = () => {
    if (useCache && initialEndpoint && cache[initialEndpoint]) {
      delete cache[initialEndpoint];
    }
  };

  return { data, isLoading: loading, error, refetch: fetchData, clearCache };
}