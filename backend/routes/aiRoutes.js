const express = require("express");
const router = express.Router();
const Task = require("../models/Task");


let pendingAction = null;

router.post("/chat", async (req, res) => {
    try {
        const { message, confirm, cancel } = req.body;

        // ================= INPUT VALIDATION =================
        if (!message || typeof message !== "string") {
            return res.json({ reply: "❌ Invalid input", refresh: false });
        }

        const normalized = message.toLowerCase().replace(/\s+/g, " ").trim();
        console.log(`[CMD] ${message}`);
        console.log(`[NORMALIZED] ${normalized}`);

        // ================= FETCH TASKS =================
        const allTasks = await Task.find({ isDeleted: false }).lean();
        const completedTasks = allTasks.filter(t => t.completed);
        const pendingTasks = allTasks.filter(t => !t.completed);

        console.log(`[DB] Total: ${allTasks.length}, Completed: ${completedTasks.length}, Pending: ${pendingTasks.length}`);

        // ================= FORMATTER (UNIFIED STYLE) =================
        const formatList = (tasks, title) => {
            if (tasks.length === 0) return `📋 ${title}: None`;
            const list = tasks
                .map((t, i) => `${i + 1}. ${t.completed ? "✅" : "📌"} ${t.title}`)
                .join("\n");
            return `📋 ${title} (${tasks.length}):\n${list}`;
        };

        // ================= CONFIRMATION =================
        if (confirm && pendingAction) {
            const action = pendingAction;
            pendingAction = null;

            if (action.type === "delete") {
                await Task.findByIdAndUpdate(action.taskId, { isDeleted: true });
                return res.json({ reply: `✅ Deleted "${action.taskTitle}"`, refresh: true });
            }

            if (action.type === "rename") {
                await Task.findByIdAndUpdate(action.taskId, { title: action.newTitle });
                return res.json({ reply: `✅ Renamed to "${action.newTitle}"`, refresh: true });
            }

            if (action.type === "complete") {
                await Task.findByIdAndUpdate(action.taskId, { completed: true });
                return res.json({ reply: `✅ Completed "${action.taskTitle}" 🎉`, refresh: true });
            }

            if (action.type === "incomplete") {
                await Task.findByIdAndUpdate(action.taskId, { completed: false });
                return res.json({ reply: `🔄 Reopened "${action.taskTitle}"`, refresh: true });
            }
        }

        if (cancel) {
            pendingAction = null;
            return res.json({ reply: "❌ Action cancelled.", refresh: false });
        }

        // ================= VIEW COMMANDS (EXACT MATCHING) =================

        // 🔵 SHOW COMPLETED TASKS
        if (normalized === "show completed" ||
            normalized === "show completed tasks" ||
            normalized === "show completed task" ||
            normalized === "completed tasks") {

            if (completedTasks.length === 0) {
                return res.json({ reply: "📭 No completed tasks yet. Complete a task: `complete [task name]`", refresh: false });
            }

            return res.json({
                reply: formatList(completedTasks, "Completed Tasks"),
                refresh: false
            });
        }

        // 🟡 SHOW ACTIVE/PENDING TASKS
        if (normalized === "show active" ||
            normalized === "show active tasks" ||
            normalized === "show active task" ||
            normalized === "show pending" ||
            normalized === "active tasks" ||
            normalized === "pending tasks") {

            if (pendingTasks.length === 0) {
                return res.json({ reply: "🎉 No active tasks! All tasks completed! Great job! 🎉", refresh: false });
            }

            return res.json({
                reply: formatList(pendingTasks, "Active Tasks"),
                refresh: false
            });
        }

        // 🟢 SHOW ALL TASKS
        if (normalized === "show all" ||
            normalized === "show all tasks" ||
            normalized === "show all task" ||
            normalized === "all tasks" ||
            normalized === "tasks" ||
            normalized === "show tasks" ||
            normalized === "show task" ||
            normalized === "list") {

            if (allTasks.length === 0) {
                return res.json({ reply: "📭 No tasks found. Create a task: `create Buy milk`", refresh: false });
            }

            return res.json({
                reply: formatList(allTasks, "All Tasks") +
                    `\n\n---\n✅ Completed: ${completedTasks.length} | 📌 Active: ${pendingTasks.length}`,
                refresh: false
            });
        }

        // ================= COMPLETE TASK =================
        const completeMatch = normalized.match(/^(complete|finish|done)\s+(.+)$/);
        if (completeMatch) {
            const title = completeMatch[2].trim();
            const task = allTasks.find(t => t.title.toLowerCase() === title);

            if (!task) {
                return res.json({ reply: `❌ Couldn't find "${title}"`, refresh: false });
            }

            if (task.completed) {
                return res.json({ reply: `✅ "${task.title}" is already completed!`, refresh: false });
            }

            pendingAction = {
                type: "complete",
                taskId: task._id,
                taskTitle: task.title
            };

            return res.json({
                reply: `❓ Mark "${task.title}" as complete?`,
                needsConfirmation: true,
                refresh: false
            });
        }

        // ================= CREATE TASK =================
        const createMatch = normalized.match(/^(create|add|new)\s+(.+)$/);
        if (createMatch) {
            const title = createMatch[2].trim();
            const exists = allTasks.find(t => t.title.toLowerCase() === title);

            if (exists) {
                return res.json({ reply: `⚠️ Task "${title}" already exists.`, refresh: false });
            }

            await Task.create({
                title,
                description: "",
                completed: false
            });

            return res.json({ reply: `✅ Created "${title}"`, refresh: true });
        }

        // ================= DELETE TASK =================
        const deleteMatch = normalized.match(/^(delete|remove)\s+(.+)$/);
        if (deleteMatch) {
            const title = deleteMatch[2].trim();
            const task = allTasks.find(t => t.title.toLowerCase() === title);

            if (!task) {
                return res.json({ reply: `❌ Couldn't find "${title}"`, refresh: false });
            }

            pendingAction = {
                type: "delete",
                taskId: task._id,
                taskTitle: task.title
            };

            return res.json({
                reply: `❓ Delete "${task.title}"?`,
                needsConfirmation: true,
                refresh: false
            });
        }

        // ================= RENAME TASK =================
        const renameMatch = normalized.match(/^rename\s+(.+?)\s+to\s+(.+)$/);
        if (renameMatch) {
            const oldTitle = renameMatch[1].trim();
            const newTitle = renameMatch[2].trim();
            const task = allTasks.find(t => t.title.toLowerCase() === oldTitle);

            if (!task) {
                return res.json({ reply: `❌ Couldn't find "${oldTitle}"`, refresh: false });
            }

            pendingAction = {
                type: "rename",
                taskId: task._id,
                newTitle: newTitle
            };

            return res.json({
                reply: `❓ Rename "${task.title}" to "${newTitle}"?`,
                needsConfirmation: true,
                refresh: false
            });
        }

        // ================= DEFAULT HELP =================
        return res.json({
            reply: `💡 **Available Commands:**\n\n` +
                `📋 **View Tasks:**\n` +
                `• "show all" - Show all tasks\n` +
                `• "show completed" - Show completed tasks\n` +
                `• "show active" - Show active tasks\n\n` +
                `⚡ **Actions:**\n` +
                `• "complete [task]" - Complete a task\n` +
                `• "create [task]" - Create a new task\n` +
                `• "delete [task]" - Delete a task\n` +
                `• "rename [old] to [new]" - Rename a task\n\n` +
                `📊 **Current Stats:**\n` +
                `Total: ${allTasks.length} | ✅ Completed: ${completedTasks.length} | 📌 Active: ${pendingTasks.length}`,
            refresh: false
        });

    } catch (error) {
        console.error("Error:", error);
        return res.json({ reply: "❌ Error: " + error.message, refresh: false });
    }
});

module.exports = router;