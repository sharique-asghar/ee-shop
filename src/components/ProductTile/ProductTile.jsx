import { useCallback } from "react";
import styles from "./ProductTile.module.scss";
import { formatPrice } from "../../helpers/utils";
import Button from "../Button/Button";

const ProductTile = ({ product, addToCart }) => {
  const formattedPrice = useCallback(
    () => formatPrice(product.price),
    [product.price]
  )();
  return (
    <div className={styles.tile} role="listitem" aria-label={product.title}>
      <img
        src={product.image}
        alt={product.title}
        className={styles.image}
        loading="lazy"
        data-testid={`product-${product.id}.image`}
      />
      <h3 className={styles.title} data-testid={`product-${product.id}.title`}>
        {product.title}
      </h3>
      <p className={styles.price} data-testid={`product-${product.id}.price`}>
        {formattedPrice}
      </p>
      <p
        className={styles.description}
        data-testid={`product-${product.id}.desc`}
      >
        {product.description}
      </p>

      <Button
        className={styles.addToCart}
        onClick={() => addToCart(product.id)}
        ariaLabel={`Add ${product.title} to cart`}
        dataTestId={`product-${product.id}.addToCartButton`}
      >
        Add to Cart
      </Button>
    </div>
  );
};

export default ProductTile;
