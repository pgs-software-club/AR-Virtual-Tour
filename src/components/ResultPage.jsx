import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Polyline } from "react-leaflet";
import L from "leaflet";

// Person Icon
const personIcon = L.icon({
  iconUrl: '/assets/images/person.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

// Marker for actual location
const actualIcon = L.icon({
  iconUrl: '/assets/images/location.png', 
  iconSize: [30, 30],
  iconAnchor: [15, 30],
});

useEffect(() => {
const playerName = getPlayerName();
const score = calculatedScore; // Replace with your actual score variable

fetch("http://localhost:5000/api/score", {
method: "POST",
headers: {
"Content-Type": "application/json",
},
body: JSON.stringify({ name: playerName, score }),
})
.then((res) => res.json())
.then((data) => console.log("Score saved", data))
.catch((err) => console.error("Error saving score", err));
}, []);

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return (
      <div>
        <h2>No result data</h2>
        <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    );
  }

  const { actual, guess, distance } = location.state;

  const calculateScore = (dist) => {
    const D = 50;
    return Math.max(0, Math.round(1000 * Math.exp(-dist / D)));
  };

  const score = calculateScore(distance);

  return (
    <div style={{ padding: "1rem", textAlign: "center" }}>
      <h1>Result</h1>
      <p><strong>Actual Location:</strong> ({actual.lat.toFixed(4)}, {actual.lng.toFixed(4)})</p>
      <p><strong>Your Guess:</strong> ({guess.lat.toFixed(4)}, {guess.lng.toFixed(4)})</p>
      <p><strong>Distance:</strong> {distance.toFixed(2)} km</p>
      <h2> Your Score: {score} / 1000</h2>

      {/* Map with Line */}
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
          {/* Actual Location Marker */}
          <Marker position={[actual.lat, actual.lng]} icon={actualIcon} />

          {/* User Guess Marker */}
          <Marker position={[guess.lat, guess.lng]} icon={personIcon} />

          {/* Line Between Guess and Actual */}
            <Polyline
            positions={[
              [actual.lat, actual.lng],
              [guess.lat, guess.lng]
            ]}
            pathOptions={{
              color: "black",
              weight: 2,
              dashArray: "10,10", // makes it dotted
            }}
          />
        </MapContainer>
      </div>

      <div>
        <button onClick={() => navigate("/")}>Home</button>{" "}
        <button onClick={() => navigate("/tour")}> Play Again</button>
      </div>
    </div>
  );
}

export default ResultPage;
