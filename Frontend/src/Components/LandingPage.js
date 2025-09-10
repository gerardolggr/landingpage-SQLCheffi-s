import React from "react";
import Header from './Header';
import Feature from './Feature';
import GameWorld from './GameWorld';
import Vision from './Vision';
import Footer from './Footer';

function LandingPage(){
    return (
        <div className="landingpage">
            <Header></Header>
            <Feature></Feature>
            <GameWorld></GameWorld>
            <Vision></Vision>
            <Footer></Footer>
        </div>
    );
}

export default LandingPage;