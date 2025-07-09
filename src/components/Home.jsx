// src/components/Home.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getPlayerName, setPlayerName } from "../utils/storage";
import "/src/styles/home.css";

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

  return (
    <div className="home-wrapper">
      <h1 className="title animated-title"> GeoVR Nepal</h1>
      <p className="subtitle">Guess where the heritage site is located!</p>
      {/* Background Video */}
      <video autoPlay loop muted className="video-element">
        <source src="/assets/test.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      {!isReady && (
        <div className="popup">
          <h2>Enter your name to start</h2>
          <input value={name} onChange={(e) => setName(e.target.value)} />
          <button onClick={handleStart}>Confirm</button>
        </div>
      )}
      {isReady && (
        <div className="home-container">
          <button className="start-button" onClick={handleStart}>
            Start Game
          </button>
        </div>
      )}

      {/* this below "reset name" button is only for the convienence during development:: Uncomment it to get the button */}

      {/* {process.env.NODE_ENV === "development" && (
        <button
          style={{
            position: "absolute",
            bottom: "10px",
            right: "10px",
            zIndex: 99,
          }}
          onClick={() => {
            localStorage.removeItem("playerName");
            window.location.reload();
          }}
        >
          Reset Name (Dev)
        </button>
      )} */}

    </div>
  );
}

export default Home;
