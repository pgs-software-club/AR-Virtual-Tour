import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";
import { getPlayerName } from "../utils/storage";

// Person Icon
const personIcon = L.icon({
  iconUrl: "/assets/images/person.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Marker for actual location
const actualIcon = L.icon({
  iconUrl: "/assets/images/location.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const [rank, setRank] = useState(null);

  if (!location.state) {
    return (
      <div>
        <h2>No result data</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  const { actual, guess, distance, message } = location.state;

  const calculateScore = (dist) => {
    const D = 50;
    return Math.max(0, Math.round(1000 * Math.exp(-dist / D)));
  };

  const score = calculateScore(distance);

  // useEffect(() => {
  //   const name = localStorage.getItem("playerName") || "Anonymous";

  //   const saveScore = async () => {
  //     try {
  //       // Save to backend
  //       const res = await fetch("http://localhost:5000/api/score", {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({ name, score }),
  //       });

  //       const saveData = await res.json();
  //       console.log("✅ Backend updated:", saveData);

  //       // Fetch updated leaderboard
  //       const response = await fetch("http://localhost:5000/api/leaderboard");
  //       const leaderboard = await response.json();

  //       leaderboard.sort((a, b) => b.score - a.score);
  //       localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

  //       // Find player rank
  //       const index = leaderboard.findIndex((entry) => entry.name === name && entry.score === score);
  //       setRank(index >= 0 ? index + 1 : null);
  //     } catch (err) {
  //       console.error("❌ Error during save/fetch:", err);
  //     }
  //   };

  //   saveScore();
  // }, [score]);

  useEffect(() => {
  const name = localStorage.getItem("playerName") || "Anonymous";

  const saveScore = async () => {
    try {
      // Save to backend
      await fetch("http://localhost:5000/api/score", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, score }),
      });

      // Get player rank from new API
      const rankRes = await fetch(`http://localhost:5000/api/rank/${name}`);
      const rankData = await rankRes.json();

      if (rankData.rank) {
        setRank(rankData.rank);
      }
    } catch (err) {
      console.error("❌ Error saving score or fetching rank:", err);
    }
  };

  saveScore();
}, [score]);

  return (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <h1>Result</h1>
      {/* <p>
        <strong>Actual Location:</strong> (
        {actual.lat.toFixed(4)}, {actual.lng.toFixed(4)})
      </p> */}

      {/* <p>
        <strong>Your Guess:</strong>{" "}
        {guess
          ? `(${guess.lat.toFixed(4)}, ${guess.lng.toFixed(4)})`
          : "❌ No guess made"}
      </p> */}

      <p>
        <strong>Distance:</strong>{" "}
        {guess ? `${distance.toFixed(2)} km` : "0 km"}
      </p>

      <h2>Your Score: {score} / 1000</h2>

      {rank && <h3>🏅 Your Rank: #{rank}</h3>}

      {message && (
        <div
          style={{
            marginTop: "10px",
            fontSize: "16px",
            color: "crimson",
            fontWeight: "bold",
          }}
        >
          {message}
        </div>
      )}

      {/* Map Only If We Have a Guess */}
      <div style={{ width: "50%", height: "250px", margin: "2rem auto" }}>
        <MapContainer
          center={[actual.lat, actual.lng]}
          zoom={7}
          style={{ width: "100%", height: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[actual.lat, actual.lng]} icon={actualIcon} />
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

      <div>
        <button onClick={() => navigate("/")}>🏠 Home</button>{" "}
        <button onClick={() => navigate("/tour")}>🔄 Play Again</button>
      </div>
    </div>
  );
}

export default ResultPage;
