import React from "react";
import restaurant from "./assets/restaurant.png";
import cats from "./assets/cats.png";
import map from "./assets/map.png";
import styles from "./GameWorld.module.css";

function GameWorld() {
  return (
    <section className={styles.gameWorld}>
      <h2 className={styles.title}>¡Conoce el mundo de Cat City!</h2>

      {/*Primera card Restaurante*/}
      <div className={styles.cardsContainer}>
        <div className={styles.item}>
          <img src={restaurant} className={styles.cardImage} alt="" />
          <div className={styles.cardBody}>
            <p className={styles.cardText}>Restaurante SQL Cheffi's</p>
          </div>
        </div>

        {/*Segunda card Personajes*/}
        <div className={styles.item}>
          <img src={cats} className={styles.cardImage} alt="" />
          <div className={styles.cardBody}>
            <p className={styles.cardText}>Restaurante SQL Cheffi's</p>
          </div>
        </div>

        {/*Tercera card Mapa*/}
        <div className={styles.item}>
          <img src={map} className={styles.cardImage} alt="" />
          <div className={styles.cardBody}>
            <p className={styles.cardText}>Restaurante SQL Cheffi's</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default GameWorld;
