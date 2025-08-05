import React, { useEffect, useState } from "react";
import MapGuess from "./MapGuess";

function FullMapGuess({ guess, onGuessSelected, onSubmit }) {
  const [localGuess, setLocalGuess] = useState(guess);
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onSubmit(localGuess || null);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [localGuess, onSubmit]);

  useEffect(() => {
    if (guess) {
      setLocalGuess(guess);
    }
  }, [guess]);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(0, 0, 0, 0.8)",
        zIndex: 2000,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 20,
          right: 30,
          color: "white",
          background: "#333",
          padding: "8px 14px",
          fontSize: "18px",
          borderRadius: "10px",
        }}
      >
        Auto-submit in: {countdown}s
      </div>

      <div
        style={{
          width: "80%",
          height: "70%",
          backgroundColor: "white",
          borderRadius: "12px",
          overflow: "hidden",
          boxShadow: "0 0 20px rgba(0,0,0,0.5)",
        }}
      >
        <MapGuess
          fullScreen={true}
          guess={localGuess}
          onGuessSelected={(coords) => {
            setLocalGuess(coords);
            onGuessSelected(coords);
          }}
        />
      </div>

      <button
        onClick={() => onSubmit(localGuess)}
        disabled={!localGuess}
        style={{
          marginTop: "20px",
          padding: "12px 24px",
          fontSize: "18px",
          borderRadius: "8px",
          backgroundColor: localGuess ? "#4CAF50" : "#888",
          color: "white",
          border: "none",
          cursor: localGuess ? "pointer" : "not-allowed",
        }}
      >
        📍 Submit Guess
      </button>
    </div>
  );
}

export default FullMapGuess;
