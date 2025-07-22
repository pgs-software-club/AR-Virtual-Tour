import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PatanScene from "../scenes/PatanScene";
import SwoyambhuScene from "../scenes/SwoyambhuScene";
import BoudhaScene from "../scenes/BoudhaScene";
import BhaktapurScene from "../scenes/BhaktapurScene";

import MapGuess, { haversineDistance } from "../components/MapGuess";
import Timer from "../components/Timer";
import FullMapGuess from "../components/FullMapGuess";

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
  const [showFullMap, setShowFullMap] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * sceneComponents.length);
    setSelectedSceneIndex(randomIndex);
  }, []);

  const handleTimeUp = () => {
    setTimeUp(true);
    setShowFullMap(true);  // Auto show full map on time up
  };

  const handleFinalSubmit = (coords) => {
    const sceneName = sceneComponents[selectedSceneIndex].name;
    const actual = sceneCoordinates[sceneName];

    const distance = coords ? haversineDistance(actual, coords) : 0;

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
        // message: coords ? null : "❌ No guess submitted. Score is 0.",
      },
    });
  };

  if (selectedSceneIndex === null) return null;

  const SelectedScene = sceneComponents[selectedSceneIndex].component;

  return (
    <>
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 999 }}>
        <button onClick={() => navigate("/")}>🏠 Home</button>
      </div>

      <div style={{ position: "absolute", top: 20, right: 20, zIndex: 999 }}>
        <button onClick={() => navigate("/leaderboard")}>🏆 Leaderboard</button>
      </div>

      {!timeUp && <Timer totalTime={4} onComplete={handleTimeUp} />}

      <SelectedScene
        onReturnHome={() => navigate("/")}
        onUserGuess={(coords) => setUserGuess(coords)}
      />

      {!timeUp && (
        <>
          <MapGuess
            guess={userGuess}
            onGuessSelected={(coords) => setUserGuess(coords)}
          />

          {/* Small button to show full map */}
          <div style={{ position: "absolute", bottom: 230, left: 20, zIndex: 1001 }}>
            <button
              onClick={() => setShowFullMap(true)}
              style={{
                padding: "6px 12px",
                fontSize: "14px",
                borderRadius: "6px",
                backgroundColor: "#007BFF",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              🔍 Open Full Map
            </button>
          </div>

          {userGuess && (
            <div style={{ position: "absolute", bottom: 40, left: 330, zIndex: 1000 }}>
              <button
                onClick={() => handleFinalSubmit(userGuess)}
                style={{
                  padding: "10px 20px",
                  fontSize: "16px",
                  borderRadius: "8px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                📍 Submit Guess
              </button>
            </div>
          )}
        </>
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
