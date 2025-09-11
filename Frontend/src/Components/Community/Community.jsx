import React from "react";
import imgComunidad from "./community.png";
import styles from "./Community.module.css";

function Community() {
  return (
    <div className={styles.container}>
      <div className={styles.whyTextContainer}>
        <h1 className={styles.whyTitle}>¿Por qué SQL Cheffi's?</h1>
        <p className={styles.whyDescription}>
          El aprendizaje de SQL a menudo es frustante y solitario. SQL Cheffi's
          está diseñado para abordar las dificultades reales que enfretan los
          principiantes en comunidad.
        </p>
      </div>
      <div className={styles.imageContainer}>
        <img
          src={imgComunidad}
          className={styles.image}
          alt="Comunidad de SQL Cheffi's"
        />
      </div>
    </div>
  );
}

export default Community;
