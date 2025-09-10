import React from "react";
import Banner from "./assets/Banner.png"; // Importa la imagen


function Feature() {
    return(
        <>
            <img src={Banner} alt="Banner" />
            <div>
                <h1>APRENDE A PENSAR EN SQL, NO SOLO A ESCRIBIRLO</h1>
                <div>
                    <p>
                        Descubre una nueva forma de dominar el lenguaje
                        de datos en una aventura culinaria de pixel art.
                    </p>
                    <button type="button">!Descargalo ya¡</button>
                    <button type="button">!Novedades¡</button>
                </div>
            </div>
        </>
    )

};

export default Feature;