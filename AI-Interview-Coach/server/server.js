/**
 * Minimal local proxy so the browser never holds the API key directly.
 * Run with: node server/server.js  (after `npm install` in /server)
 * Requires ANTHROPIC_API_KEY in a .env file (see .env.example).
 */
require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.ANTHROPIC_API_KEY;
const MODEL = "claude-sonnet-4-6";

if (!API_KEY) {
  console.warn("⚠️  ANTHROPIC_API_KEY is not set. Copy server/.env.example to server/.env and add your key.");
}

async function callClaude(prompt, maxTokens = 600) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": API_KEY,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }]
    })
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Anthropic API error ${res.status}: ${errText}`);
  }
  const data = await res.json();
  return data.content?.map(c => c.text || "").join("") || "";
}

function safeJsonParse(text, fallback) {
  try {
    return JSON.parse(text.replace(/```json|```/g, "").trim());
  } catch (e) {
    return fallback;
  }
}

// ---- Generate interview questions ----
app.post("/api/questions", async (req, res) => {
  try {
    const { role, experience, count } = req.body;
    const prompt = `Generate ${count} realistic interview questions for a ${experience} candidate applying for a ${role} role.
Return ONLY a JSON array, no preamble, no markdown fences, in this exact shape:
[{"q": "question text", "cat": "technical|behavioral|general", "difficulty": "easy|medium|hard", "keywords": ["keyword1","keyword2"]}]`;
    const text = await callClaude(prompt, 700);
    const questions = safeJsonParse(text, []);
    res.json({ questions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---- Evaluate a single answer ----
app.post("/api/feedback", async (req, res) => {
  try {
    const { question, transcript, durationSeconds } = req.body;
    const prompt = `You are an interview coach. Evaluate this answer.
Question: "${question.q}" (category: ${question.cat}, difficulty: ${question.difficulty})
Candidate's spoken answer (transcribed): "${transcript}"
Answer duration: ${durationSeconds} seconds

Score each from 0-100: completeness, technical, grammar, confidence, communication, overall (average).
Give 2-3 short, specific, encouraging suggestions for improvement.
Return ONLY JSON in this exact shape, no markdown fences:
{"scores": {"completeness": 0, "technical": 0, "grammar": 0, "confidence": 0, "communication": 0, "overall": 0}, "suggestions": ["...", "..."]}`;
    const text = await callClaude(prompt, 500);
    const parsed = safeJsonParse(text, null);
    res.json(parsed || { error: "parse_failed", raw: text });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`AI Interview Coach proxy running on http://localhost:${PORT}`));
