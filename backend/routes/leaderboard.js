import express from "express";
import Player from "../models/Player.js";

const router = express.Router();

// POST /api/score – update or create a player score
router.post("/score", async (req, res) => {
  const { name, score } = req.body;

  if (!name || typeof score !== "number") {
    return res.status(400).json({ message: "Name and score are required" });
  }

  try {
    let player = await Player.findOne({ name });

    if (player) {
      player.score += score;
    } else {
      player = new Player({ name, score });
    }

    await player.save();
    res.json({ message: "Score updated", player });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/leaderboard – get top players
router.get("/leaderboard", async (req, res) => {
  try {
    const topPlayers = await Player.find().sort({ score: -1 }).limit(10);
    res.json(topPlayers);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get leaderboard" });
  }
});

// Rank for resultPage
router.get("/rank/:name", async (req, res) => {
  const { name } = req.params;

  try {
    const players = await Player.find().sort({ score: -1 });
    const rank = players.findIndex(player => player.name === name);
    if (rank === -1) {
      return res.status(404).json({ message: "Player not found" });
    }

    res.json({ rank: rank + 1 }); // rank is zero-indexed
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
