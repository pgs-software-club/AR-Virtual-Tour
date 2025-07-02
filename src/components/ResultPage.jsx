import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return (
      <div>
        <h2>No data available</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  const { actual, guess, distance } = location.state;

  // Scoring function
  const calculateScore = (dist) => {
    const D = 50; // decay factor (you can tune this)
    return Math.max(0, Math.round(1000 * Math.exp(-dist / D)));
  };

  const score = calculateScore(distance);

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>📍 Result</h1>
      <p><strong>Actual Location:</strong> ({actual.lat.toFixed(4)}, {actual.lng.toFixed(4)})</p>
      <p><strong>Your Guess:</strong> ({guess.lat.toFixed(4)}, {guess.lng.toFixed(4)})</p>
      <p><strong>Distance:</strong> {distance.toFixed(2)} km</p>
      <h2>🎯 Your Score: {score} / 1000</h2>

      <div style={{ marginTop: "2rem" }}>
        <button onClick={() => navigate("/")}>🏠 Home</button>{" "}
        <button onClick={() => navigate("/virtualtour")}>🔁 Play Again</button>
      </div>
    </div>
  );
}

export default ResultPage;
