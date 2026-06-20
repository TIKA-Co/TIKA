import "dotenv/config";
import express from "express";
import cors from "cors";

import { supabase } from "./config/supabase.js";
import notesRouter from "./routes/notes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "API is running" });
});

// Verifies the Supabase connection by running a lightweight query.
app.get("/api/db-check", async (req, res) => {
  const { error } = await supabase.from("notes").select("id").limit(1);
  if (error) {
    return res.status(500).json({ ok: false, error: error.message });
  }
  res.json({ ok: true, message: "Connected to Supabase" });
});

app.use("/api/notes", notesRouter);

export default app;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}
