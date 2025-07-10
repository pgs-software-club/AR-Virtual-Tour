import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";

const personIcon = L.icon({
  iconUrl: "/assets/images/person.png",
  iconSize: [40, 40],
  iconAnchor: [20, 40],
});

function haversineDistance(p1, p2) {
  const toRad = (deg) => deg * (Math.PI / 180);
  const R = 6371;
  const dLat = toRad(p2.lat - p1.lat);
  const dLon = toRad(p2.lng - p1.lng);
  const lat1 = toRad(p1.lat);
  const lat2 = toRad(p2.lat);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function LocationMarker({ onGuess }) {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      setPosition(e.latlng);
      onGuess(e.latlng);
    },
  });

  return position ? <Marker position={position} icon={personIcon} /> : null;
}

const MapGuess = ({ onGuessSelected, fullScreen = false, guess }) => {
  const containerStyle = fullScreen
    ? { width: "100%", height: "100%" }
    : {
        position: "absolute",
        bottom: 20,
        left: 20,
        zIndex: 1000,
        width: "300px",
        height: "200px",
        border: "2px solid black",
      };

  return (
    <div style={containerStyle}>
      <MapContainer center={[27.7, 85.3]} zoom={7} style={{ width: "100%", height: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {guess && <Marker position={guess} icon={personIcon} />}
        <LocationMarker onGuess={onGuessSelected} />
      </MapContainer>
    </div>
  );
};

export { MapGuess as default, haversineDistance };
