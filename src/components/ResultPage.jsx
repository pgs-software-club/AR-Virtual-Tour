import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../styles/resultpage.css";
import { FaHome, FaTrophy } from "react-icons/fa";

const personIcon = L.icon({
  iconUrl: "/assets/images/person.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

const actualIcon = L.icon({
  iconUrl: "/assets/images/location.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return (
      <div className="result-container">
        <h2>No result data</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  const { actual, guess, distance, message, sceneName } = location.state;

  const calculateScore = (dist, hasGuess) => {
    if (!hasGuess) return 0;
    const D = 50;
    return Math.max(0, Math.round(1000 * Math.exp(-dist / D)));
  };

  const score = calculateScore(distance, !!guess);

  useEffect(() => {
    const name = localStorage.getItem("playerName") || "Anonymous";

    const saveScore = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/score", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, score }),
        });

        const saveData = await res.json();
        console.log("✅ Backend updated:", saveData);

        const response = await fetch("http://localhost:5000/api/leaderboard");
        const leaderboard = await response.json();

        leaderboard.sort((a, b) => b.score - a.score);
        localStorage.setItem("leaderboard", JSON.stringify(leaderboard));
      } catch (err) {
        console.error("❌ Error during save/fetch:", err);
      }
    };

    saveScore();
  }, [score]);

  return (
    <div className="result-container">
      <h1 className="result-title"> Your Round Results</h1>

      <div className="info-box">
        {/* <p>
          <strong>📍 Actual Location:</strong> (
          {actual.lat.toFixed(4)}, {actual.lng.toFixed(4)})
        </p> */}

        {/* <p>
          <strong>🧍 Your Guess:</strong>{" "}
          {guess
            ? `(${guess.lat.toFixed(4)}, ${guess.lng.toFixed(4)})`
            : "❌ No guess made"}
        </p> */}

        <p>
          <strong> Distance:</strong>{" "}
          {guess ? `${distance.toFixed(2)} km` : "0 km"}
        </p>

        

        {sceneName && (
          <p>
            <strong> Location:</strong>{" "}
            {sceneName.charAt(0).toUpperCase() + sceneName.slice(1)}
          </p>
        )}

        <h2 className="score-display">
          <FaTrophy size={20} /> Score: {score} / 1000
        </h2>

        {message && <div className="message">{message}</div>}
      </div>

      <div className="map-wrapper">
        <MapContainer
          center={[actual.lat, actual.lng]}
          zoom={7}
          scrollWheelZoom={false}
          style={{ width: "100%", height: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[actual.lat, actual.lng]} icon={actualIcon} />{" "}
          {/*return name of actual location*/}
          {guess && (
            <>
              <Marker position={[guess.lat, guess.lng]} icon={personIcon} />
              <Polyline
                positions={[
                  [actual.lat, actual.lng],
                  [guess.lat, guess.lng],
                ]}
                pathOptions={{
                  color: "black",
                  weight: 2,
                  dashArray: "10,10",
                }}
              />
            </>
          )}
        </MapContainer>
      </div>

      <div className="button-group">
        <button onClick={() => navigate("/")}>
          <FaHome size={20} /> Home
        </button>
        <button onClick={() => navigate("/tour")}>🔄 Play Again</button>
      </div>
    </div>
  );
}

export default ResultPage;
