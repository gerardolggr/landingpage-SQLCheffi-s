import React from "react";
import Banner from "./Banner.png";
import styles from "./Feature.module.css";

function Feature() {
  return (
    <>
      <img src={Banner} alt="Banner" className={styles.imgBanner} />
      <div>
        <h1 className={styles.featH1}>
          APRENDE A PENSAR EN SQL, NO SOLO A ESCRIBIRLO
        </h1>
        <div className={styles.contentFeat}>
          <p>
            Descubre una nueva forma de dominar el lenguaje de datos en una
            aventura culinaria de pixel art.
          </p>
          <div className={styles.buttons}>
            <button id={styles.buttonDownload} type="button">
              <a className={styles.links} href="">
                !Descargalo ya¡
              </a>
            </button>
            <button id={styles.buttonNews} type="button">
              <a className={styles.links} href="">
                !Novedades¡
              </a>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Feature;
