import { useState, useEffect } from "react";
import { useProducts } from "../hooks/useProducts";
import { useCart } from "../hooks/useCart";
import CartDrawer from "../components/CartDrawer/CartDrawer";
import ProductList from "../components/ProductList/ProductList";
import Layout from "../components/Layout/Layout";
import Spinner from "../components/Spinner/Spinner";

const HomePage = () => {
  const { loading, products } = useProducts();
  const { cartItems, addToCart, removeFromCart, clearCart, totalQuantity } =
    useCart();
  const [isCartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isCartOpen]);

  return (
    <Layout
      totalQuantity={totalQuantity}
      onCartToggle={() => setCartOpen(!isCartOpen)}
    >
      {loading ? (
        <Spinner />
      ) : (
        <>
          <ProductList
            products={products}
            cartItems={cartItems}
            onAddToCart={addToCart}
            removeFromCart={removeFromCart}
          />
          {isCartOpen && (
            <CartDrawer
              products={products}
              cartItems={cartItems}
              onClose={() => setCartOpen(false)}
              addToCart={addToCart}
              removeFromCart={removeFromCart}
              clearCart={clearCart}
            />
          )}
        </>
      )}
    </Layout>
  );
};

export default HomePage;
