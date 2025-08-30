import { useState, useCallback } from "react";

const useCart = () => {
  const [cartItems, setCartItems] = useState({});

  const addToCart = useCallback((productId) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCartItems((prev) => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId] -= 1;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems({});
  }, []);

  const totalQuantity = Object.values(cartItems).reduce(
    (qtySum, currQty) => qtySum + currQty,
    0
  );

  return { cartItems, addToCart, removeFromCart, clearCart, totalQuantity };
};

export { useCart };
