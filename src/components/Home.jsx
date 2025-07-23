// src/components/Home.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPlayerName, setPlayerName } from "../utils/storage";
import { FaEye, FaMapMarkerAlt, FaTrophy, FaPlay } from "react-icons/fa";
import "../styles/home.css";

function Home() {
  const [name, setName] = useState("");
  const [isReady, setIsReady] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedName = getPlayerName();
    if (savedName) {
      setName(savedName);
      setIsReady(true);
    }
  }, []);

  const handleStart = () => {
    if (!name) return alert("Please enter your name!");
    setPlayerName(name);
    navigate("/tour");
  };

  const goToLeaderboard = () => {
    navigate("/leaderboard");
  };

  return (
    <div className="home-wrapper">
      <h1 className="main-title">
        GEO <span className="vr-gradient">VR</span> 
      </h1>
      <h2 className="subtitle">Nepal </h2>
         {/* <img className="nepal-flag" src="/assets/F.png" alt="Nepal Flag" /> */}

    

      {!isReady ? (
        <div className="popup">
          <h3>Enter your name to start</h3>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <button onClick={handleStart}>Confirm</button>
        </div>
      ) : (
        <div className="feature-card">
          <div className="features">
            <div className="feature">
              <FaEye className="feature-icon red" />
              <h4>Explore</h4>
              <p>360° views of iconic Nepal locations</p>
            </div>
            <div className="feature">
              <FaMapMarkerAlt className="feature-icon yellow" />
              <h4>Guess</h4>
              <p>Pin locations on the interactive map</p>
            </div>
            <div className="feature">
              <FaTrophy className="feature-icon green" />
              <h4>Compete</h4>
              <p>Challenge players worldwide</p>
            </div>
          </div>
          <div className="actions">
            <button className="start-button" onClick={handleStart}>
              <FaPlay /> Start Adventure
            </button>
            <button className="leaderboard-button" onClick={goToLeaderboard}>
              🏆 Leaderboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
