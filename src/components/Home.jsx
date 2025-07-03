// src/components/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "/src/styles/Home.css"; // Adjust the path as necessary

function Home() {
const navigate = useNavigate();

const startGame = () => {
navigate("/play");
};

return (
<div className="home-container">
{/* Background Video */}
<video autoPlay loop muted className="background-video">
<source src="/assets/test.mp4" type="video/mp4" />
Your browser does not support the video tag.
</video>

  {/* Overlay content */}
  <div className="content-box">
    <h1 className="title animated-title">🗺️ GeoVR Nepal</h1>
    <p className="subtitle">Guess where the heritage site is located!</p>
    <button className="start-button" onClick={startGame}>
      🚀 Start Game
    </button>
  </div>
</div>
);
}

export default Home;