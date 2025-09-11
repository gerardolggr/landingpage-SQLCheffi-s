import React from "react";
import styles from "./Card.module.css";

//Componente card reutilizable
function Card({ title, text }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardBody}>
        <h5 className={styles.cardTitle}>{title}</h5>
        <p className={styles.cardText}>{text}</p>
      </div>
    </div>
  );
}

export default Card;
