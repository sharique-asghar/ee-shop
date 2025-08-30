import { useCallback } from "react";
import { formatPrice } from "../../helpers/utils";
import styles from "./CartDrawer.module.scss";
import Image from "next/image";

const CartDrawer = ({
  products,
  cartItems,
  onClose,
  addToCart,
  removeFromCart,
  clearCart,
}) => {
  const itemsInCart = Object.entries(cartItems)
    .map(([id, quantity]) => {
      const product = products.find((p) => p.id === Number(id));
      return product
        ? { ...product, quantity, totalPrice: quantity * product.price }
        : null;
    })
    .filter(Boolean);

  const totalPrice = itemsInCart.reduce(
    (acc, item) => acc + item.totalPrice,
    0
  );

  const formattedTotalPrice = useCallback(
    () => formatPrice(totalPrice),
    [totalPrice]
  )();

  return (
    <>
      <div
        className={styles.backdrop}
        onClick={onClose}
        data-testid="backdrop"
      />
      <aside
        className={styles.drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <header className={styles.header}>
          <h2 id="cart-title">Your Cart</h2>
          <button
            onClick={onClose}
            aria-label="Close Cart"
            className={styles.closeButton}
          >
            <Image src="/cross.svg" width={30} height={30} alt="cross icon" />
          </button>
        </header>

        {itemsInCart.length === 0 ? (
          <p className={styles.empty}>Your cart is empty.</p>
        ) : (
          <ul className={styles.cartList}>
            {itemsInCart.map(({ id, title, quantity, totalPrice }, index) => (
              <li key={id} className={styles.cartItem}>
                <span
                  className={styles.itemTitle}
                  data-testid={`cartItem-${index}-${title}`}
                >
                  {title}
                </span>
                <div className={styles.quantityControls}>
                  <button
                    onClick={() => removeFromCart(id)}
                    aria-label={`Remove one ${title}`}
                    className={styles.controlButton}
                  >
                    −
                  </button>
                  <span className={styles.quantity}>
                    <strong>{quantity}</strong>
                  </span>
                  <button
                    onClick={() => addToCart(id)}
                    aria-label={`Add one ${title}`}
                    className={styles.controlButton}
                  >
                    +
                  </button>
                </div>
                <span
                  className={styles.itemTotalPrice}
                  data-testid={`cartItem-${index}-${title}.price`}
                >
                  <strong>{formatPrice(totalPrice)}</strong>
                </span>
              </li>
            ))}
          </ul>
        )}

        {itemsInCart.length > 0 && (
          <footer className={styles.footer}>
            <span className={styles.cartTotalPrice}>
              <strong>{`Total: ${formattedTotalPrice}`}</strong>
            </span>
            <button className={styles.clearButton} onClick={clearCart}>
              Clear Cart
            </button>
          </footer>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
