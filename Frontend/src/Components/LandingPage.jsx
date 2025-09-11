import React from "react";
import Header from "./Header/Header";
import Feature from "./Feature/Feature";
import Community from "./Community/Community";
import Card from "./Card/Card";
import GameWorld from "./GameWorld/GameWorld";
import Vision from "./Vision/Vision";
import Footer from "./Footer/Footer";
import styles from "./LandingPage.module.css";

function LandingPage() {
  return (
    <>
      <Header></Header>
      <Feature></Feature>
      <Community></Community>

      {/*Sección Card props*/}
      <div className={styles.cardSection}>
        <Card
          title="Más alla de la sintaxis"
          text="El juego enseña este cambio de paradigma a través de una narrativa tangible."
        ></Card>
        <Card
          title="Aprendizaje activo"
          text="El juego ofrece un entorno de codificación integrado y estable, para que puedas enfocarte 100% en el aprendizaje."
        ></Card>
        <Card
          title="La narrativa es la clave"
          text="Resuelve un problema del mundo real en el restaurante de gatos, como encontrar todos los ingredientes con menos de 10 unidades en stock."
        ></Card>
      </div>

      <GameWorld></GameWorld>
      <Vision></Vision>
      <Footer></Footer>
    </>
  );
}

export default LandingPage;
