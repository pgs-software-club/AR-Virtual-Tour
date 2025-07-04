// src/components/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css"
function Home() {
  const navigate = useNavigate();

  const startGame = () => {
    navigate("/play");
  };

  return (
    <div className="background-image">
      <h1>🗺️ GeoVR Nepal</h1>
      <p>Guess where the heritage site is located!</p>
      <button onClick={startGame}>Start Game</button>
      <section className="heritage-row">
        <img src="/home/Image1.png" alt="Nepal Heritage" className="heritage-img" />
        <img src="/home/Image2.png" alt="Nepal Heritage" className="heritage-img" />
        <img src="/home/Image3.png" alt="Nepal Heritage" className="heritage-img" />
      </section>
    
    </div>
  );
}

export default Home;
