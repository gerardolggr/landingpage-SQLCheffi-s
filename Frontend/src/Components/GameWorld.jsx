import React from "react";
import restaurant from "./assets/restaurant.png";
import cats from "./assets/cats.png";
import map from "./assets/map.png";

function GameWorld() {
  return (
    <>
      <h2>¡Conoce el mundo de Cat City!</h2>

      <div className="card">
        <img src={restaurant} alt="" />
        <div className="card-body">
          <p>Restaurante SQL Cheffi's</p>
        </div>
      </div>
      <div className="card">
        <img src={cats} alt="" />
        <div className="card-body">
          <p>Variedad de personajes</p>
        </div>
      </div>
      <div className="card">
        <img src={map} alt="" />
        <div className="card-body">
          <p>Mini mapa del restaurante</p>
        </div>
      </div>
    </>
  );
}

export default GameWorld;
