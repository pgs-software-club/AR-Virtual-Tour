import React, { useState, useEffect } from "react";

const patanImages = [
  { id: "patan1", src: "/assets/patan/1.jpg", alt: "Patan View 1" },
  { id: "patan2", src: "/assets/patan/2.jpg", alt: "Patan View 2" },
  { id: "patan3", src: "/assets/patan/3.jpg", alt: "Patan View 3" },
];

function PatanScene({ onReturnHome }) {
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

      {/* Next Arrow Icon */}
      {currentIndex < patanImages.length - 1 && (
        <a-entity position="2 2 -4">
          <a-image
            id="next-hotspot"
            src="#arrow-icon"
            class="clickable"
            height="1"
            width="1"
            position="-1 -2 -2"
            otation="0 0 0"
          material="opacity: 0.7; transparent: true"
          animation__mouseenter="property: scale; to: 2 2 2; dur: 300; startEvents: mouseenter"
          animation__mouseleave="property: scale; to: 1 1 1; dur: 300; startEvents: mouseleave"
          ></a-image>
        </a-entity>
      )}



      

      {/* Undo Button */}
      {history.length > 0 && (
        <a-entity position="-2 2 -4">
          {/* <a-plane
            id="undo-button"
            class="clickable"
            color="orange"
            height="0.8"
            width="2.5"
            opacity="0.9"
          >
            <a-text
              value="Undo"
              align="center"
              color="black"
              position="0 0 0.01"
            />
          </a-plane> */}
          <a-image
            id="undo-button"
            src="#arrow-icon"
            class="clickable"
            height="1"
            width="1"
            position="-1 -2 -2"
            otation="0 0 0"
          material="opacity: 0.7; transparent: true"
          animation__mouseenter="property: scale; to: 2 2 2; dur: 300; startEvents: mouseenter"
          animation__mouseleave="property: scale; to: 1 1 1; dur: 300; startEvents: mouseleave"
          ></a-image>



        </a-entity>
      )}

      {/* Home Button */}
      {/* <a-entity position="0 3 -4">
        <a-plane>
          id="home-button"
          class="clickable"
          color="red"
          height="0.6"
          width="2.5"
          opacity="0.9"
        
          <a-text
            value="🏠 Home"
            align="center"
            color="white"
            position="0 0 0.01"
          />
        </a-plane>
      </a-entity> */}

      {/* Progress Tracker (Vertical Bar on Right Side) */}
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
      </a-entity>
    </a-scene>
  );
}

export default PatanScene;
