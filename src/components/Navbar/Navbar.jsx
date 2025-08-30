import Image from "next/image";
import styles from "./Navbar.module.scss";

const Navbar = ({ totalQuantity, onCartToggle }) => {
  return (
    <nav className={styles.navbar}>
      <div className={styles.navContent}>
        <div className={styles.logo} data-testid="brand-logo">
          <img
            src="https://www.equalexperts.com/wp-content/uploads/2024/10/2024-Logo.svg"
            alt="EE logo"
          />
        </div>
        <button
          aria-label="Toggle cart"
          className={styles.cartButton}
          onClick={onCartToggle}
          data-testid="cart-button"
        >
          <Image
            src="/cart.svg"
            alt="Cart"
            width={30}
            height={30}
            priority="false"
          />
          {totalQuantity > 0 && (
            <span className={styles.badge} data-testid="cart-total-quantity">
              {totalQuantity}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
