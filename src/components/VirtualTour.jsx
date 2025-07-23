import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PatanScene from "../scenes/PatanScene";
import SwoyambhuScene from "../scenes/SwoyambhuScene";
import BoudhaScene from "../scenes/BoudhaScene";
import BhaktapurScene from "../scenes/BhaktapurScene";

import MapGuess, { haversineDistance } from "../components/MapGuess";
import Timer from "../components/Timer";
import FullMapGuess from "../components/FullMapGuess";

import "../styles/VirtualTour.css"; // Keep the style import

const sceneComponents = [
  { name: "patan", component: PatanScene },
  { name: "swoyambhu", component: SwoyambhuScene },
  { name: "boudha", component: BoudhaScene },
  { name: "bhaktapur", component: BhaktapurScene },
];

const sceneCoordinates = {
  patan: { lat: 27.6734, lng: 85.3248 },
  bhaktapur: { lat: 27.671, lng: 85.4298 },
  boudha: { lat: 27.7215, lng: 85.3616 },
  swoyambhu: { lat: 27.7149, lng: 85.2906 },
};

function VirtualTour() {
  const [selectedSceneIndex, setSelectedSceneIndex] = useState(null);
  const [userGuess, setUserGuess] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const [showFullMap, setShowFullMap] = useState(false); // Added to fix showFullMap usage
  const navigate = useNavigate();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * sceneComponents.length);
    setSelectedSceneIndex(randomIndex);
  }, []);

  const handleTimeUp = () => {
    setTimeUp(true);
    setShowFullMap(true); // Auto show full map on time up
  };

  const handleFinalSubmit = (coords) => {
    const sceneName = sceneComponents[selectedSceneIndex].name;
    const actual = sceneCoordinates[sceneName];

    if (!coords) {
      navigate("/result", {
        state: {
          actual,
          guess: null,
          distance: 0,
          message: "",
        },
      });
      return;
    }

    const distance = haversineDistance(actual, coords);

    const leaderboardEntry = {
      location: sceneName,
      distance: distance.toFixed(2),
      timestamp: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    existing.push(leaderboardEntry);
    localStorage.setItem("leaderboard", JSON.stringify(existing));

    navigate("/result", {
      state: {
        actual,
        guess: coords,
        distance,
        message: null,
      },
    });
  };

  if (selectedSceneIndex === null) return null;

  const SelectedScene = sceneComponents[selectedSceneIndex].component;

  return (
    <>
      {/* Navigation Buttons */}
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 999 }}>
        <button onClick={() => navigate("/")}>🏠 Home</button>
      </div>

      <div style={{ position: "absolute", top: 20, right: 20, zIndex: 999 }}>
        <button onClick={() => navigate("/leaderboard")}>🏆 Leaderboard</button>
      </div>

      {/* Countdown Timer */}
      {!timeUp && <Timer totalTime={5} onComplete={handleTimeUp} />}

      {/* Submit Guess Button */}
      {!timeUp && userGuess && (
        <div style={{ position: "absolute", bottom: 40, left: 330, zIndex: 1000 }}>
          <button onClick={() => handleFinalSubmit(userGuess)}>
            📍 Submit Guess
          </button>
        </div>
      )}

      {/* Render VR Scene */}
      <SelectedScene
        onReturnHome={() => navigate("/")}
        onUserGuess={(coords) => setUserGuess(coords)}
      />

      {/* Map View */}
      {!timeUp && (
        <div className="map-container">
          <MapGuess
            guess={userGuess}
            onGuessSelected={(coords) => setUserGuess(coords)}
          />
        </div>
      )}

      {(timeUp || showFullMap) && (
        <FullMapGuess
          guess={userGuess}
          onGuessSelected={(coords) => setUserGuess(coords)}
          onSubmit={(coords) => handleFinalSubmit(coords)}
        />
      )}
    </>
  );
}

export default VirtualTour;
