import React, { useEffect, useState } from "react";
import MapGuess from "./MapGuess";

function FullMapGuess({ guess, onGuessSelected, onSubmit }) {
  const [localGuess, setLocalGuess] = useState(guess || null);
  const [countdown, setCountdown] = useState(10);

  // Countdown for auto-submit
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          clearInterval(timer);
          onSubmit(localGuess || null); // ✅ auto-submit even if no guess
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [localGuess, onSubmit]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      {/* Countdown Timer */}
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 30,
          color: "white",
          background: "#222",
          padding: "6px 12px",
          fontSize: "18px",
          borderRadius: "8px",
        }}
      >
        Auto-submit in: {countdown}s
      </div>

      {/* Centered Square Map */}
      <div
        style={{
          width: "350px",
          height: "350px",
          backgroundColor: "white",
          border: "3px solid white",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <MapGuess
          fullScreen={true}
          guess={localGuess}
          onGuessSelected={(coords) => {
            setLocalGuess(coords);
            onGuessSelected(coords); // Update parent
          }}
        />
      </div>

      {/* Submit Button */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() => onSubmit(localGuess)}
          disabled={!localGuess}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            borderRadius: "8px",
            backgroundColor: localGuess ? "#4CAF50" : "#999",
            color: "white",
            border: "none",
            cursor: localGuess ? "pointer" : "not-allowed",
          }}
        >
          📍 Submit Guess
        </button>
      </div>
    </div>
  );
}

export default FullMapGuess;
