import React, { useState, useEffect } from "react";

const manakamanaImages = [
  {
    id: "manakamana1",
    src: "/assets/Manakamna/m3.jpg",
    alt: "Manakamana View 1",
    nextPosition: "1.5 -1 -3.5",
    nextRotation: "-45 0 0",
    undoPosition: null,
    undoRotation: null,
  },
  {
    id: "manakamana2",
    src: "/assets/Manakamna/m2.jpg",
    alt: "Manakamana View 2",
    nextPosition: "-2.5 -2 -5.5",
    nextRotation: "-45 0 0",
    undoPosition: "-2.5 -3 -5.5",
    undoRotation: "-45 0 180",
  },
  {
    id: "manakamana3",
    src: "/assets/Manakamna/m1.jpg",
    alt: "Manakamana View 3",
    nextPosition: null,
    nextRotation: null,
    undoPosition: "-4.5 -2 -3.5",
    undoRotation: "-45 0 220",
  },
];

function ManakamanaScene({ onReturnHome }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const next = () => {
    if (currentIndex < manakamanaImages.length - 1) {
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
      else if (id === "home-button") onReturnHome?.();
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [currentIndex, history, onReturnHome]);

  const currentImage = manakamanaImages[currentIndex];

  return (
    <a-scene
      vr-mode-ui="enabled: true"
      cursor="rayOrigin: mouse"
      embedded
      style={{ width: "100%", height: "100%", position: "absolute" }}
    >
      <a-assets>
        <img id="arrow-icon" src="/assets/patan/arbb.png" alt="Arrow Icon" />
        {manakamanaImages.map(({ id, src, alt }) => (
          <img key={id} id={id} src={src} alt={alt} crossOrigin="anonymous" />
        ))}
      </a-assets>

      <a-sky src={`#${currentImage.id}`} rotation="0 -130 0" />

      <a-entity camera look-controls wasd-controls position="0 1.6 0" />
      <a-cursor fuse="true" fuse-timeout="1000" color="white" />

      {/* Next Hotspot */}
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

      {/* Undo Hotspot */}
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
    </a-scene>
  );
}

export default ManakamanaScene;
