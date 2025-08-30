import React from "react";
import styles from "./Button.module.scss";

const Button = ({
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
  ariaLabel = null,
  dataTestId,
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${styles.button} ${className}`}
      disabled={disabled}
      aria-label={ariaLabel}
      data-testid={dataTestId}
    >
      {children}
    </button>
  );
};

export default Button;
