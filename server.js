const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post("/api/luna", async (req, res) => {
  const userMessage = req.body.message;
  console.log("Received body:", req.body);
  console.log("User message:", userMessage);

  if (typeof userMessage === "undefined" || userMessage.trim() === "") {
    return res.status(400).send("Missing message");
  }

  try {
    console.log("Sending message to OpenAI:", userMessage);
    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "You are Luna, a cute and friendly maid. Speak in an adorable manner and respond to the user with kind and helpful advice.",
          },
          { role: "user", content: userMessage },
        ],
        max_tokens: 500,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    const lunaReply = response.data.choices[0].message.content;
    res.json({ reply: lunaReply });
  } catch (error) {
    console.error(error.response ? error.response.data : error.message);
    res.status(500).send("Error communicating with AI service");
  }
});

app.listen(PORT, () => {
  console.log(`Server is runing on port http://localhost:${PORT}`);
});
