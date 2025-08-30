import { getProductsData } from "../services/ecommerceServices";
import { useState, useEffect, useCallback } from "react";

const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchData = useCallback(async () => {
    if (loading) return;
    setLoading(true);

    try {
      const data = await getProductsData();
      setProducts(data);
    } catch (err) {
      console.error("Error fetching videos:", err);
    } finally {
      setLoading(false);
    }
  }, [loading]);

  useEffect(() => {
    fetchData();
  }, []);

  return { loading, products };
};

export { useProducts };
