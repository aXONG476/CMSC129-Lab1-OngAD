require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// =======================
// Middleware
// =======================
app.use(cors());
app.use(express.json());

// =======================
// MongoDB Connection
// =======================
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB connected"))
    .catch((err) => {
        console.error("MongoDB connection error:", err);
        process.exit(1);
    });

// =======================
// Routes
// =======================
app.get("/", (req, res) => {
    res.send("TaskFlow API is running...");
});

// Task Routes
app.use("/api/tasks", require("./routes/taskRoutes"));

app.use("/api/ai", require("./routes/aiOllama"));

//const aiOllama = require("./routes/aiOllama");
//app.use("/api/ai", aiOllama);

// =======================
// Server Start
// =======================
const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});