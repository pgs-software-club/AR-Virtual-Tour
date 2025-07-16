import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PatanScene from "../scenes/PatanScene";
import SwoyambhuScene from "../scenes/SwoyambhuScene";
import BoudhaScene from "../scenes/BoudhaScene";
import BhaktapurScene from "../scenes/BhaktapurScene"; 




import MapGuess, { haversineDistance } from "../components/MapGuess";

const sceneComponents = [
{ name: "patan", component: PatanScene },
{ name: "swoyambhu", component: SwoyambhuScene },
{ name: "boudha", component: BoudhaScene },
{ name: "bhaktapur", component: BhaktapurScene },
// Add the rest: { name: "bhaktapur", component: BhaktapurScene }, etc.
];

function VirtualTour() {
  const [selectedSceneIndex, setSelectedSceneIndex] = useState(null);
  const [userGuess, setUserGuess] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * sceneComponents.length);
    setSelectedSceneIndex(randomIndex);
  }, []);

  if (selectedSceneIndex === null) return null;

  const SelectedScene = sceneComponents[selectedSceneIndex].component;
  const sceneName = sceneComponents[selectedSceneIndex].name;

  const sceneCoordinates = {
  patan: { lat: 27.6734, lng: 85.3248 },
  bhaktapur: { lat: 27.6710, lng: 85.4298 },
  boudha: { lat: 27.7215, lng: 85.3616 },
  swoyambhu: { lat: 27.7149, lng: 85.2906 },
  };


  return (
    <>
      {/* Navigation Header */}
      <div style={{ position: "absolute", top: 20, left: 20, zIndex: 999 }}>
        <button onClick={() => navigate("/")}>🏠</button>
      </div>

      <div style={{ position: "absolute", top: 20, right: 20, zIndex: 999, }} > <button onClick={() => navigate("/leaderboard")}>🏆 Leaderboard</button> </div>

      {/* Guess Button */}
      {userGuess && (
        <div style={{ position: "absolute", bottom: 40, left: 330, zIndex: 1000 }}>
          <button
            onClick={() => {
              const actual = sceneCoordinates[sceneName];
              const distance = haversineDistance(actual, userGuess);
              navigate("/result", {
                state: {
                  actual,
                  guess: userGuess,
                  distance,
                },
              });
            }}
          >
           Guess
          </button>
        </div>
      )}

      {/* Render the selected A-Frame scene and mini map */}
      <SelectedScene
        onReturnHome={() => navigate("/")}
        onUserGuess={(coords) => setUserGuess(coords)}
      />
      <MapGuess onGuessSelected={(coords) => setUserGuess(coords)} />
    </>
  );
}

export default VirtualTour;
