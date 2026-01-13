import express from "express";
 
const app = express();

app.use(express.json());
 
const OPENAI_KEY = process.env.OPENAI_API_KEY;

const CLIENT_SECRET = process.env.CLIENT_SECRET;
 
// simple health route

app.get("/", (req, res) => res.send("OK"));
 
app.post("/api/chat", async (req, res) => {

  try {

    if (req.headers["x-my-app-secret"] !== CLIENT_SECRET) {

      return res.status(401).json({ error: "Unauthorized" });

    }
 
    const userMessage = req.body.message ?? "";
 
    // Use global fetch (Node 18+)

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

    const reply = data.output_text ?? JSON.stringify(data);

    res.json({ reply });

  } catch (err) {

    console.error("chat error:", err);

    res.status(500).json({ error: "Internal error" });

  }

});
 
const port = process.env.PORT || 10000;

app.listen(port, () => console.log(`Server listening on ${port}`));

 
