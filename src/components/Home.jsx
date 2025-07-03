import React from "react";
import { useNavigate } from "react-router-dom";
import "/src/styles/Home.css"; // Adjust the path as necessary

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="homepage">
      <h1>🗺️ Guess the Heritage Site</h1>
      <p>Explore 360° views and guess the heritage site on the map.</p>
      <button onClick={() => navigate("/tour")}>Start Game</button>
    </div>
  );
};

export default HomePage;
