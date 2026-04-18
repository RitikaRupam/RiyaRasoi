const express = require("express");
const router = express.Router();
const OpenAI = require("openai");

const client = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

router.post("/", async (req, res) => {
  const { message } = req.body;

  // 🧠 STATIC CONTEXT (can upgrade to DB later)
  const context = `
  You are a chatbot for a restaurant called Riya Rasoi.
  Menu includes paneer, thali, dosa, etc.
  Answer politely and help users order food.
  `;

  try {
    const response = await client.chat.completions.create({
      model: "gpt-4.1-mini",
      messages: [
        { role: "system", content: context },
        { role: "user", content: message },
      ],
    });

    res.json({
      reply: response.choices[0].message.content,
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Chat failed");
  }
});

module.exports = router;
