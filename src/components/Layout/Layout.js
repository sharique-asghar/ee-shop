import React from "react";
import Navbar from "../Navbar/Navbar";
import styles from "./Layout.module.scss";

function Layout({ children, ...props }) {
  return (
    <div className="layout" data-testid="layout">
      <Navbar {...props} />
      <main className={styles.container}>{children}</main>
    </div>
  );
}

export default Layout;
