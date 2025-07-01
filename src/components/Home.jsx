// src/components/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const startGame = () => {
    navigate("/play");
  };

  return (
    <div className="home-container">
      <h1>🗺️ GeoVR Nepal</h1>
      <p>Guess where the heritage site is located!</p>
      <button onClick={startGame}>Start Game</button>
    </div>
  );
}

export default Home;
