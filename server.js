import express from "express";

import fetch from "node-fetch";
 
const app = express();

app.use(express.json());
 
const OPENAI_KEY = process.env.OPENAI_API_KEY;

const CLIENT_SECRET = process.env.CLIENT_SECRET;
 
app.post("/api/chat", async (req, res) => {

  if (req.headers["x-my-app-secret"] !== CLIENT_SECRET) {

    return res.status(401).json({ error: "Unauthorized" });

  }
 
  const userMessage = req.body.message;
 
  const r = await fetch("https://api.openai.com/v1/responses", {

    method: "POST",

    headers: {

      "Authorization": `Bearer ${OPENAI_KEY}`,

      "Content-Type": "application/json"

    },

    body: JSON.stringify({

      model: "gpt-4o-mini",

      input: userMessage

    })

  });
 
  const data = await r.json();

  res.json({ reply: data.output_text });

});
 
app.listen(process.env.PORT || 10000, () => {

  console.log("Server running");

});

 
