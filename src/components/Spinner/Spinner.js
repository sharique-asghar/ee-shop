import React from "react";
import styles from "./Spinner.module.scss";

const Spinner = () => {
  return (
    <div data-testid="spinner-container">
      <div className={styles.spinner} data-testid="spinner"></div>
    </div>
  );
};

export default Spinner;
