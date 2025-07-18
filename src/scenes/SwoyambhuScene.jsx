import React, { useState, useEffect } from "react";

const swoyambhuImages = [
  {
    id: "swoyambhu1",
    src: "/assets/patan/S1.jpg",
    alt: "Swoyambhu View 1",
    nextPosition: "0 -1.5 -4",
    nextRotation: "-45 0 0",
    undoPosition: null,
    undoRotation: null,
  },
  {
    id: "swoyambhu2",
    src: "/assets/patan/S2.jpg",
    alt: "Swoyambhu View 2",
    nextPosition: "-1.5 -2 -7",
    nextRotation: "-45 0 0",
    undoPosition: "-1.7 -3.5 -7",
    undoRotation: "-45 0 180",
  },
  {
    id: "swoyambhu3",
    src: "/assets/patan/S3.jpg",
    alt: "Swoyambhu View 3",
    nextPosition: null,
    nextRotation: null,
    undoPosition: "-5.5 -2 -4",
    undoRotation: "-45 0 220",
  },
];

function SwoyambhuScene({ onReturnHome }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [history, setHistory] = useState([]);

  const next = () => {
    if (currentIndex < swoyambhuImages.length - 1) {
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

  const currentImage = swoyambhuImages[currentIndex];

  return (
    <a-scene
      vr-mode-ui="enabled: true"
      cursor="rayOrigin: mouse"
      embedded
      style={{ width: "100%", height: "100%", position: "absolute" }}
    >
      <a-assets>
        <img id="arrow-icon" src="/assets/patan/arbb.png" alt="Arrow Icon" />
        {swoyambhuImages.map(({ id, src, alt }) => (
          <img key={id} id={id} src={src} alt={alt} crossOrigin="anonymous" />
        ))}
      </a-assets>

      <a-sky src={`#${currentImage.id}`} rotation="0 -130 0" />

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

      {/* Progress Tracker */}
      {/* <a-entity position="3 1 -4">
        <a-entity position="3 0 -4">
          {swoyambhuImages.map((_, i) => (
            <a-box
              key={i}
              height="0.4"
              width="0.3"
              depth="0.3"
              position={`0 ${i * 0.5} 0`}
              color={i <= currentIndex ? "lime" : "gray"}
              material="opacity: 0.8; transparent: true"
            />
          ))}
        </a-entity>
      </a-entity> */}
    </a-scene>
  );
}

export default SwoyambhuScene;
