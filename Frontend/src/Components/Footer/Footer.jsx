import React from "react";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <div>
      <div className={styles.footer}>
        <p>© 2025 HACKRUSH. Todos los derechos reservados.</p>
        <p>
          Un proyecto de Hackrush, un equipo de Oaxaca, Chiapas y Guanajuato.
        </p>
      </div>
    </div>
  );
}

export default Footer;
