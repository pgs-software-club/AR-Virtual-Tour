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

function VirtualTour() {
  const [selectedSceneIndex, setSelectedSceneIndex] = useState(null);
  const [userGuess, setUserGuess] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const navigate = useNavigate();

  const sceneCoordinates = {
    patan: { lat: 27.6734, lng: 85.3248 },
    bhaktapur: { lat: 27.6710, lng: 85.4298 },
    boudha: { lat: 27.7215, lng: 85.3616 },
    swoyambhu: { lat: 27.7149, lng: 85.2906 },
  };

  // Pick a random scene on load
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * sceneComponents.length);
    setSelectedSceneIndex(randomIndex);
  }, []);

  const handleTimeUp = () => {
    setTimeUp(true);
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
      {/* Home Button */}
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 999 }}>
        <button onClick={() => navigate("/")}>🏠</button>
      </div>

      {/* Countdown Timer */}
      {!timeUp && <Timer totalTime={45} onComplete={handleTimeUp} />}

      {/* Submit Button (only before full map) */}
      {!timeUp && userGuess && (
        <div style={{ position: "absolute", bottom: 40, left: 330, zIndex: 1000 }}>
          <button onClick={() => handleFinalSubmit(userGuess)}>📍 Submit Guess</button>
        </div>
      )}

      {/* Render selected A-Frame scene */}
      <SelectedScene
        onReturnHome={() => navigate("/")}
        onUserGuess={(coords) => setUserGuess(coords)}
      />

      {/* Mini Map or Full Map */}
      {!timeUp ? (
        <MapGuess
          guess={userGuess}
          onGuessSelected={(coords) => setUserGuess(coords)}
        />
      ) : (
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
