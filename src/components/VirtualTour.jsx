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

import "../styles/VirtualTour.css";
import { FaHome, FaTrophy } from "react-icons/fa";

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
  halesi: { lat: 27.1917, lng: 86.6228 },
  janakpur: { lat: 26.7286, lng: 85.925 },
  manakamana: { lat: 27.8943323, lng: 84.5693859 },
  everest: { lat: 27.9881, lng: 86.925 },
  pashupatinath: { lat: 27.7104, lng: 85.3486 },
  pathibhara: { lat: 27.6058315, lng: 87.7677222 }, 
  worldpeacepagoda: { lat: 28.200735, lng: 83.944809 },
  basantpur: { lat: 27.7042, lng: 85.3072 }, 
  changunarayan: { lat: 27.7289, lng: 85.4211 },
  pokhara: { lat: 28.204, lng: 83.963 }, 
};

function VirtualTour() {
  const [selectedSceneIndex, setSelectedSceneIndex] = useState(null);
  const [userGuess, setUserGuess] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const [showFullMap, setShowFullMap] = useState(false);
  const [showHalfMap, setShowHalfMap] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * sceneComponents.length);
    setSelectedSceneIndex(randomIndex);
  }, []);

  const handleTimeUp = () => {
    setTimeUp(true);
    setShowFullMap(true);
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
        sceneName,
      },
    });
  };

  if (selectedSceneIndex === null) return null;

  const SelectedScene = sceneComponents[selectedSceneIndex].component;

  return (
    <>
      <div className="top-bar">
        <button className="icon-button" onClick={() => navigate("/")}>
          <FaHome size={20} />
        </button>

        <Timer totalTime={120} onComplete={handleTimeUp} className="icon-button" />

        <button
          className="icon-button"
          onClick={() => navigate("/leaderboard")}
        >
          <FaTrophy size={20} />
        </button>
      </div>

      {!timeUp && (
        <>
          <SelectedScene
            onReturnHome={() => navigate("/")}
            onUserGuess={(coords) => setUserGuess(coords)}
          />

          {showHalfMap ? (
            <div
              className="map-container"
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                width: '100%',
                height: '40vh', // you can adjust height here
                zIndex: 999,
                borderTop: '2px solid #ddd',
                backgroundColor: '#fff',
              }}
            >
              <MapGuess
                guess={userGuess}
                onGuessSelected={(coords) => setUserGuess(coords)}
              />

              <button
                onClick={() => setShowHalfMap(false)}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 10,
                  zIndex: 1001,
                  padding: "6px 12px",
                  fontSize: "14px",
                  borderRadius: "6px",
                  backgroundColor: "#101457ff",
                  color: "white",
                  border: "none",
                  cursor: "pointer",
                }}
              >
                ✖ Minimize Map
              </button>
            </div>
          ) : (
            <button
              onClick={() => setShowHalfMap(true)}
              style={{
                position: "absolute",
                bottom: 100,
                left: 125,
                zIndex: 1001,
                padding: "8px 16px",
                fontSize: "16px",
                borderRadius: "8px",
                backgroundColor: "#101457ff",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Open Map
            </button>
          )}

          {userGuess && (
            <div className="submit-button-container">
              <button
                onClick={() => handleFinalSubmit(userGuess)}
                className="submit-button"
              >
                Submit Guess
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
