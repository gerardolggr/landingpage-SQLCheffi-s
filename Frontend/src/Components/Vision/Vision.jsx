import React from "react";
import plataform from "./plataform.png";
import styles from "./Vision.module.css";

function Vision() {
  return (
    <div>
      <h2 className={styles.H2}>
        Nuestra Visión: Empoderando a una nueva Generación de Analistas
      </h2>
      <div>
        <p>
          SQL Cheffi's es el primer paso hacia una plataforma educativa que
          democratiza el acceso a una de las habilidades más demandadas en el
          economía digital.
        </p>
      </div>
      <div>
        <img src={plataform} alt="" />
        <p>Transformar la forma en el que mundo aprende.</p>
      </div>
    </div>
  );
}

export default Vision;
