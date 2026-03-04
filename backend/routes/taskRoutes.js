const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// Get all active tasks
router.get("/", async (req, res) => {
    const tasks = await Task.find({ isDeleted: false });
    res.json(tasks);
});

// Get trash
router.get("/trash", async (req, res) => {
    const tasks = await Task.find({ isDeleted: true });
    res.json(tasks);
});

// Create task
router.post("/", async (req, res) => {
    const task = await Task.create(req.body);
    res.json(task);
});

// Update task
router.put("/:id", async (req, res) => {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
        new: true,
    });
    res.json(task);
});

// Soft delete
router.delete("/:id", async (req, res) => {
    await Task.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: "Moved to trash" });
});

// Restore
router.put("/restore/:id", async (req, res) => {
    await Task.findByIdAndUpdate(req.params.id, { isDeleted: false });
    res.json({ message: "Restored" });
});

// Empty trash
router.delete("/empty/trash", async (req, res) => {
    await Task.deleteMany({ isDeleted: true });
    res.json({ message: "Trash emptied" });
});

module.exports = router;