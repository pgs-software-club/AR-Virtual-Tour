import React, { useState, useEffect } from "react";
import MapGuess from "../components/MapGuess";

const patanImages = [
  {
    id: "patan1",
    src: "/assets/patan/1.jpg",
    alt: "Patan View 1",
    nextPosition: "1 0.2 -3",
    nextRotation: "-45 0 0",
    undoPosition: null,
    undoRotation: null,
  },
  {
    id: "patan2",
    src: "/assets/patan/2.jpg",
    alt: "Patan View 2",
    nextPosition: "-1.5 -2 -6",
    nextRotation: "-45 0 0",
    undoPosition: "-1.5 -4 -6",
    undoRotation: "0 0 180",
  
  },
  {
    id: "patan3",
    src: "/assets/patan/3.jpg",
    alt: "Patan View 3",
    nextPosition: null,
    nextRotation: null,
    undoPosition: "-1 -1.2 -3",
    undoRotation: "-45 0 0",
    
  }
];

// Haversine Formula
// function calculateDistance(p1, p2) {
//   const toRad = (deg) => deg * (Math.PI / 180);
//   const R = 6371; // Earth's radius in km
//   const dLat = toRad(p2.lat - p1.lat);
//   const dLon = toRad(p2.lng - p1.lng);
//   const lat1 = toRad(p1.lat);
//   const lat2 = toRad(p2.lat);

//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(lat1) * Math.cos(lat2) *
//     Math.sin(dLon / 2) * Math.sin(dLon / 2);

//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   return R * c;
// }

function PatanScene({ onReturnHome, onUserGuess }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const next = () => {
    if (currentIndex < patanImages.length - 1) {
      setHistory((prev) => [...prev, currentIndex]);
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const undo = () => {
    if (history.length > 0) {
      const last = history[history.length - 1];
      setHistory((prev) => prev.slice(0, -1));
      setCurrentIndex(last);
    }
  };

  useEffect(() => {
    const handleClick = (e) => {
      const id = e.target.id;
      if (id === "next-hotspot") next();
      else if (id === "undo-button") undo();
      else if (id === "home-button") onReturnHome();
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [history, currentIndex, onReturnHome]);

  const currentImage = patanImages[currentIndex];

  return (
    <a-scene
      vr-mode-ui="enabled: true"
      cursor="rayOrigin: mouse"
      embedded
      style={{ width: "100%", height: "100%", position: "absolute" }}
    >
      <a-assets>
        <img id="arrow-icon" src="/assets/patan/arbb.png" alt="Arrow Icon" />
        {patanImages.map(({ id, src, alt }) => (
          <img key={id} id={id} src={src} alt={alt} crossOrigin="anonymous" />
        ))}
      </a-assets>

      <a-sky src={`#${patanImages[currentIndex].id}`} rotation="0 -130 0" />

      <a-entity camera look-controls wasd-controls position="0 1.6 0" />
      <a-cursor fuse="true" fuse-timeout="1000" color="white" />

      {/* Next Arrow */}
      {currentImage.nextPosition && (
        <a-entity position={currentImage.nextPosition}>
          <a-image
            id="next-hotspot"
            src="#arrow-icon"
            class="clickable"
            height="1"
            width="1"
            rotation={currentImage.nextRotation}
            material="opacity: 0.7; transparent: true"
            animation__mouseenter="property: scale; to: 2 2 2; dur: 300; startEvents: mouseenter"
            animation__mouseleave="property: scale; to: 1 1 1; dur: 300; startEvents: mouseleave"
          />
        </a-entity>
      )}

      {/* Undo Arrow */}
      {currentImage.undoPosition && history.length > 0 && (
        <a-entity position={currentImage.undoPosition}>
          <a-image
            id="undo-button"
            src="#arrow-icon"
            class="clickable"
            height="1"
            width="1"
            rotation={currentImage.undoRotation}
            material="opacity: 0.7; transparent: true"
            animation__mouseenter="property: scale; to: 2 2 2; dur: 300; startEvents: mouseenter"
            animation__mouseleave="property: scale; to: 1 1 1; dur: 300; startEvents: mouseleave"
          />
        </a-entity>
      )}


      {/* Progress Bar
      <a-entity position="3 0 -4">
        {patanImages.map((_, i) => (
          <a-box
            key={i}
            height="0.4"
            width="0.3"
            depth="0.1"
            position={`0 ${i * 0.5} 0`}
            color={i <= currentIndex ? "lime" : "gray"}
            material="opacity: 0.8; transparent: true"
          />
        ))}
      </a-entity> */}
    </a-scene>
  );
}

export default PatanScene;
