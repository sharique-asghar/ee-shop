import { useCallback } from "react";
import { formatPrice } from "../../helpers/utils";
import styles from "./CartDrawer.module.scss";
import Image from "next/image";
import Button from "../Button/Button";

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
          <Button
            onClick={onClose}
            ariaLabel="Close Cart"
            className={styles.closeButton}
            dataTestId="close-button"
          >
            <Image src="/cross.svg" width={30} height={30} alt="cross icon" />
          </Button>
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
                  <Button
                    onClick={() => removeFromCart(id)}
                    ariaLabel={`Remove one ${title}`}
                    className={styles.controlButton}
                  >
                    −
                  </Button>
                  <span className={styles.quantity}>
                    <strong>{quantity}</strong>
                  </span>
                  <Button
                    onClick={() => addToCart(id)}
                    ariaLabel={`Add one ${title}`}
                    className={styles.controlButton}
                  >
                    +
                  </Button>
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
            <Button
              className={styles.clearButton}
              onClick={clearCart}
              dataTestId="clear-cart"
            >
              Clear Cart
            </Button>
          </footer>
        )}
      </aside>
    </>
  );
};

export default CartDrawer;
