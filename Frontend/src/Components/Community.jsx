import React from "react";
import imgComunidad from './assets/community.png';

function Community(){
    return (
        <>
            <div>
                <div>
                    <h1>¿Por qué SQL Cheffi's?</h1>
                    <p>
                        El aprendizaje de SQL a menudo es frustante y solitario.
                        SQL Cheffi's está diseñado para abordar las dificultades
                        reales que enfretan los principiantes en comunidad.
                    </p>
                </div>

                <img src={imgComunidad} alt="Comunidad de SQL Cheffi's" />
            </div>
        </>
    )
}

export default Community;