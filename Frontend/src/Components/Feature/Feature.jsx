import React from "react";
import Banner from "./Banner.png"; // Importa la imagen correctamente
// ...existing code...

function Feature() {
  return (
    <>
      <img src={Banner} alt="Banner" />
      <div>
        <h1>APRENDE A PENSAR EN SQL, NO SOLO A ESCRIBIRLO</h1>
        <div>
          <p>
            Descubre una nueva forma de dominar el lenguaje de datos en una
            aventura culinaria de pixel art.
          </p>
          <button type="button">
            <a href="">!Descargalo ya¡</a>
          </button>
          <button type="button">
            <a href="">!Novedades¡</a>
          </button>
        </div>
      </div>
    </>
  );
}

export default Feature;
