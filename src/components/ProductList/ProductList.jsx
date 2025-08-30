import ProductTile from "../ProductTile/ProductTile";
import styles from "./ProductList.module.scss";

const ProductList = ({ products, cartItems, onAddToCart, removeFromCart }) => {
  return (
    <section
      className={styles.list}
      role="list"
      aria-label="Product List"
      data-testid="ee-product-list"
    >
      {products.map((product) => (
        <ProductTile
          key={product.id}
          product={product}
          quantity={cartItems[product.id] || 0}
          addToCart={onAddToCart}
          removeFromCart={removeFromCart}
        />
      ))}
    </section>
  );
};

export default ProductList;
