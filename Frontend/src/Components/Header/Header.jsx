import React from "react";
import styles from "./Header.module.css";

function Header() {
  return (
    <>
      <header className={styles}>
        <div className={styles.headerP}>
          <p>HACKRUSH</p>
        </div>

        <div className={styles.headerP}>
          <p>PYTHON'S PICKLESS</p>
        </div>
      </header>

      <div>
        <h1 className={styles.headerH1}>SQL CHEFFIS'S</h1>
      </div>
    </>
  );
}

export default Header;
