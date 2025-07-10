import mongoose from "mongoose";

const PlayerSchema = new mongoose.Schema({
name: { type: String, required: true, unique: true },
score: { type: Number, default: 0 },
});

export default mongoose.model("Player", PlayerSchema);