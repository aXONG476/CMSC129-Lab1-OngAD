const express = require("express");
const router = express.Router();
const { Ollama } = require("ollama");
const Task = require("../models/Task");

const ollama = new Ollama({ host: 'http://127.0.0.1:11434' });

router.post("/chat", async (req, res) => {
    try {
        const { message, history = [] } = req.body;

        // 1. Fetch active tasks (context awareness)
        const tasks = await Task.find({ isDeleted: false });

        // 2. Strong system prompt (STRICT JSON + better reasoning)
        const systemPrompt = `
You are TaskFlow AI, an assistant integrated into a task manager.

You MUST return ONLY valid JSON. No explanations outside JSON.

Available actions:
1. CREATE
2. UPDATE
3. DELETE
4. NONE

Rules:
- CREATE requires: title (string), description (string optional)
- UPDATE requires: id (string), completed (boolean optional)
- DELETE requires: id (string)
- NEVER invent task IDs. Use only from provided data.
- If task not found → action = NONE

Task List:
${JSON.stringify(tasks)}

Response format:
{
  "action": "CREATE | UPDATE | DELETE | NONE",
  "data": { },
  "reply": "Short conversational response to user"
}
`;

        // 3. Call Ollama
        const response = await ollama.chat({
            model: "llama3.2",
            messages: [
                { role: "system", content: systemPrompt },
                ...history,
                { role: "user", content: message }
            ],
            format: "json"
        });

        // 4. Safe JSON parsing
        let result;
        try {
            result = JSON.parse(response.message.content);
        } catch (err) {
            return res.json({
                reply: "I had trouble understanding that. Can you rephrase?",
                refresh: false
            });
        }

        let refresh = false;

        // 5. Execute actions safely
        if (result.action === "CREATE" && result.data?.title) {
            await Task.create({
                title: result.data.title,
                description: result.data.description || ""
            });
            refresh = true;
        }

        else if (result.action === "UPDATE" && result.data?.id) {
            await Task.findByIdAndUpdate(result.data.id, result.data);
            refresh = true;
        }

        else if (result.action === "DELETE" && result.data?.id) {
            await Task.findByIdAndUpdate(result.data.id, { isDeleted: true });
            refresh = true;
        }

        // 6. Send response
        res.json({
            reply: result.reply || "Done.",
            refresh
        });

    } catch (error) {
        console.error("AI ERROR:", error);

        res.status(500).json({
            reply: "AI is currently unavailable. Please check if Ollama is running.",
            refresh: false
        });
    }
});

module.exports = router;