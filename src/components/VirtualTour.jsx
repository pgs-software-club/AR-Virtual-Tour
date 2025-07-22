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
  const navigate = useNavigate();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * sceneComponents.length);
    setSelectedSceneIndex(randomIndex);
  }, []);

  const handleTimeUp = () => {
    setTimeUp(true);
<<<<<<< HEAD
=======
    setShowFullMap(true); // Auto show full map on time up
>>>>>>> 212a7aab8f4e8b08d44f59a58a0594784d2088a6
  };

  const handleFinalSubmit = (coords) => {
    const sceneName = sceneComponents[selectedSceneIndex].name;
    const actual = sceneCoordinates[sceneName];

    if (!coords) {
      // No guess submitted
      navigate("/result", {
        state: {
          actual,
          guess: null,
          distance: 0,
          message: "❌ No guess submitted. Score is 0.",
        },
      });
      return;
    }

    const distance = haversineDistance(actual, coords);

    // Save to localStorage for leaderboard
    const leaderboardEntry = {
      location: sceneName,
      distance: distance.toFixed(2),
      timestamp: new Date().toISOString(),
    };

    const existing = JSON.parse(localStorage.getItem("leaderboard") || "[]");
    existing.push(leaderboardEntry);
    localStorage.setItem("leaderboard", JSON.stringify(existing));

    // Navigate to result page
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

<<<<<<< HEAD
      {/* Countdown Timer */}
      {!timeUp && <Timer totalTime={5} onComplete={handleTimeUp} />}
=======
      {!timeUp && <Timer totalTime={45} onComplete={handleTimeUp} />}
>>>>>>> 212a7aab8f4e8b08d44f59a58a0594784d2088a6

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

<<<<<<< HEAD
      {/* Render Map */}
      {!timeUp ? (
        <MapGuess
          guess={userGuess}
          onGuessSelected={(coords) => setUserGuess(coords)}
        />
      ) : (
=======
      {!timeUp && (
        <>
          <div className="map-container">
            <MapGuess
              guess={userGuess}
              onGuessSelected={(coords) => setUserGuess(coords)}
            />
          </div>

          {/* Small button to show full map */}
          {/* <div
            style={{
              position: "absolute",
              bottom: 230,
              left: 20,
              zIndex: 1001,
            }}
          >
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
          </div> */}

          {userGuess && (
            <div className="submit-button-container">
              <button
                onClick={() => handleFinalSubmit(userGuess)}
                className="submit-button"
              >
                📍 Submit Guess
              </button>
            </div>
          )}
        </>
      )}

      {(timeUp || showFullMap) && (
>>>>>>> 212a7aab8f4e8b08d44f59a58a0594784d2088a6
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
