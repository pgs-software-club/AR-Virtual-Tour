import React, { useEffect, useState } from "react";
import { getPlayerName } from "../utils/storage";

function Leaderboard() {
const [players, setPlayers] = useState([]);
const currentPlayer = getPlayerName();

useEffect(() => {
fetch("http://localhost:5000/api/leaderboard")
.then((res) => res.json())
.then((data) => setPlayers(data))
.catch((err) => console.error("Error fetching leaderboard", err));
}, []);

return (
<div style={{ padding: "20px" }}>
<h1>🏆 Leaderboard</h1>
<table style={{ width: "100%", textAlign: "left" }}>
<thead>
<tr>
<th>Rank</th>
<th>Name</th>
<th>Points</th>
</tr>
</thead>
<tbody>
{players.map((player, index) => (
<tr
key={player._id}
style={{
backgroundColor:
player.name === currentPlayer ? "#d0f0c0" : "transparent",
}}
>
<td>{index + 1}</td>
<td>{player.name}</td>
<td>{player.score}</td>
</tr>
))}
</tbody>
</table>
</div>
);
}

export default Leaderboard;