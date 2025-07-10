import express from "express";
import Player from "../models/Player.js";

const router = express.Router();

// Add or update player score
router.post("/", async (req, res) => {
const { name, score } = req.body;
if (!name || score === undefined) return res.status(400).json({ message: "Missing fields" });

try {
const player = await Player.findOne({ name });
if (player) {
  player.score += score;
  await player.save();
} else {
  await Player.create({ name, score });
}

res.status(200).json({ message: "Score updated" });
} catch (err) {
res.status(500).json({ message: "Server error" });
}
});

// Get leaderboard
router.get("/", async (req, res) => {
try {
const topPlayers = await Player.find().sort({ score: -1 }).limit(10);
res.json(topPlayers);
} catch (err) {
res.status(500).json({ message: "Server error" });
}
});

export default router;