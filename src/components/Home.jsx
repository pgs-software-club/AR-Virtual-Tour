// src/components/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "/src/styles/home.css";

function Home() {
const navigate = useNavigate();

const startGame = () => {
navigate("/tour");
};

return (
<div className="home-wrapper">
  <h1 className="title animated-title"> GeoVR Nepal</h1>
  <p className="subtitle">Guess where the heritage site is located!</p>
{/* Background Video */}
<video autoPlay loop muted className="video-element">
<source src="/assets/test.mp4" type="video/mp4" />
Your browser does not support the video tag.
</video>
  <div className="home-container">
    <button className="start-button" onClick={startGame}>
      Start Game
    </button>
  </div>
</div>
);
}

export default Home;