// import "../styles/leaderboard.css";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getPlayerName } from "../utils/storage";
import "../styles/leaderboard.css";

// Get emoji from country code
const getFlagEmoji = (code) => {
  if (!code) return "";
  return code
    .toUpperCase()
    .replace(/./g, (char) => String.fromCodePoint(127397 + char.charCodeAt()));
};

// Get name initials
const getInitials = (name) => {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
};

function Leaderboard() {
  const [players, setPlayers] = useState([]);
  const currentPlayer = getPlayerName();
  const navigate = useNavigate();

  const fetchLeaderboard = () => {
    fetch("http://localhost:8002/api/leaderboard")
      .then((res) => res.json())
      .then((data) => setPlayers(data))
      .catch((err) => console.error("Error fetching leaderboard", err));
  };

  useEffect(() => {
    fetchLeaderboard();
    const interval = setInterval(fetchLeaderboard, 10000); // every 10s
    return () => clearInterval(interval);
  }, []);

  const handleStartPlaying = () => {
    navigate("/tour");
  };

  return (
    <div className="leaderboard-container">
      <button className="back-button" onClick={() => window.history.back()}>
        ← Back
      </button>
      <h1 className="title">Leaderboard</h1>
      <p className="subtitle">Top Nepal Explorers</p>

      <div className="leaderboard-scrollable">
        {players.map((player, index) => {
          const isCurrent = player.name === currentPlayer;
          return (
            <div
              key={player._id}
              className={`leaderboard-card ${
                isCurrent ? "current-player" : ""
              } ${
                index === 0
                  ? "gold"
                  : index === 1
                  ? "silver"
                  : index === 2
                  ? "bronze"
                  : ""
              }`}
            >
              <div className="rank-circle">{index + 1}</div>
              <div className="avatar">{getInitials(player.name)}</div>
              <div className="player-info">
                <div className="player-name">
                  {getFlagEmoji(player.country)} {player.name}
                </div>
              </div>
              <div className="score">{player.score.toLocaleString()} pts</div>
            </div>
          );
        })}
      </div>

      <button className="start-button" onClick={handleStartPlaying}>
        ▶ Start Playing
      </button>
    </div>
  );
}

export default Leaderboard;
