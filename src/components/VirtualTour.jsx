import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import PatanScene from "../scenes/PatanScene";
import SwoyambhuScene from "../scenes/SwoyambhuScene";
import BoudhaScene from "../scenes/BoudhaScene";
import BhaktapurScene from "../scenes/BhaktapurScene";
import LumbiniScene from "../scenes/LumbiniScene";
import HalesiMahadevScene from "../scenes/HalesiMahadevScene";
import JanakpurScene from "../scenes/JanakpurScene";
import ManakamanaScene from "../scenes/ManakamanaScene";
import MountEverestScene from "../scenes/MountEverestScene";  
import PashupatinathScene from "../scenes/PashupatinathScene"; 
import PathibharaScene from "../scenes/PathibharaScene"; 
import WorldPeacePagodaScene from "../scenes/WorldPeacePagodaScene";
import BasantpurScene from "../scenes/BasantpurScene";
import ChangunarayanScene from "../scenes/ChangunarayanScene";
import PokharaScene from "../scenes/PokharaScene";

import MapGuess, { haversineDistance } from "../components/MapGuess";
import Timer from "../components/Timer";
import FullMapGuess from "../components/FullMapGuess";


import "../styles/VirtualTour.css"; // Keep the style import

const sceneComponents = [
  { name: "patan", component: PatanScene },
  { name: "swoyambhu", component: SwoyambhuScene },
  { name: "boudha", component: BoudhaScene },
  { name: "bhaktapur", component: BhaktapurScene },
  { name: "lumbini", component: LumbiniScene },
  { name: "halesi", component: HalesiMahadevScene },
  { name: "janakpur", component: JanakpurScene },
  { name: "manakamana", component: ManakamanaScene },
  { name: "everest", component: MountEverestScene },
  { name: "pashupatinath", component: PashupatinathScene },
  { name: "pathibhara", component: PathibharaScene },
  { name: "worldpeacepagoda", component: WorldPeacePagodaScene },
  { name: "basantpur", component: BasantpurScene },
  { name: "changunarayan", component: ChangunarayanScene },
  { name: "pokhara", component: PokharaScene }, 

  
];

const sceneCoordinates = {
  patan: { lat: 27.6734, lng: 85.3248 },
  bhaktapur: { lat: 27.671, lng: 85.4298 },
  boudha: { lat: 27.7215, lng: 85.3616 },
  swoyambhu: { lat: 27.7149, lng: 85.2906 },
  lumbini: { lat: 27.469554, lng: 83.275788 },
  halesi: { lat: 27.19006, lng: 86.622391 },
  janakpur: { lat: 27.19006, lng: 86.622391 },
  manakamana: { lat: 27.8943323, lng: 84.5693859 },
  everest: { lat: 27.9881, lng: 86.9250 },
  pashupatinath: { lat: 27.7104, lng: 85.3486 },
  pathibhara: { lat: 27.6058315, lng: 87.7677222 }, 
  worldpeacepagoda: { lat: 28.200735 , lng: 83.944809 },
  basantpur: { lat: 27.7042, lng: 85.3072 }, 
  changunarayan: { lat: 27.7289 , lng: 85.4211  },
  pokhara: { lat: 28.204 , lng: 83.963  }, 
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
      {!timeUp && <Timer totalTime={30} onComplete={handleTimeUp} />}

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
