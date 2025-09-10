import React from "react";
import styles from "./Header.module.css";

function Header() {
  return (
    <header>
      <div className={styles.headerP}>
        <p>HACKRUSH</p>
      </div>

      <div className={styles.headerH1}>
        <h1>SQL CHEFFIS'S</h1>
      </div>

      <div className={styles.headerP}>
        <p>PYTHON'S PICKLESS</p>
      </div>
    </header>
  );
}

export default Header;
