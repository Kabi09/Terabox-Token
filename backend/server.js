require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/terbox-token";

// Middleware
app.use(cors());
app.use(express.json());

// Schema & Model — stores a single document of any shape
const dataSchema = new mongoose.Schema(
    { payload: { type: mongoose.Schema.Types.Mixed, required: true } },
    { timestamps: true }
);
const Data = mongoose.model("Data", dataSchema);

// ─── POST /api/data ────────────────────────────────────────
// Deletes ALL old documents, then inserts the new one.
app.post("/api/data", async (req, res) => {
    try {
        await Data.deleteMany({}); // remove old data
        const doc = await Data.create({ payload: req.body });
        res.status(201).json({ success: true, data: doc });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ─── GET /api/data ─────────────────────────────────────────
// Returns the latest (and only) document.
app.get("/api/data", async (_req, res) => {
    try {
        const doc = await Data.findOne().sort({ createdAt: -1 });
        if (!doc) return res.status(404).json({ success: false, error: "No data found" });
        res.json({ success: true, data: doc });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

// ─── Start ─────────────────────────────────────────────────
mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB connected");
        app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
    })
    .catch((err) => {
        console.error("❌ MongoDB connection error:", err.message);
        process.exit(1);
    });
