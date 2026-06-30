/**
 * Talks to the local proxy server (server/server.js), which holds the
 * Anthropic API key server-side. If the proxy isn't running (e.g. you
 * forgot to start it, or you're demoing offline), every function falls
 * back automatically to the local rule-based logic in js/questionBank.js
 * and js/scoring.js — so the app never hard-fails mid-demo.
 *
 * To enable: run `node server/server.js` (after npm install + setting
 * server/.env with your ANTHROPIC_API_KEY), then set AI_CONFIG.enabled = true.
 */
const AI_CONFIG = {
  enabled: false, // flip to true once server/server.js is running
  proxyUrl: "http://localhost:3001"
};

async function aiGenerateQuestions(role, experience, count) {
  if (!AI_CONFIG.enabled) return generateQuestions(role, experience, count);
  try {
    const res = await fetch(`${AI_CONFIG.proxyUrl}/api/questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ role, experience, count })
    });
    const data = await res.json();
    if (!data.questions || !data.questions.length) throw new Error("empty");
    return data.questions;
  } catch (err) {
    console.warn("AI question generation unavailable, using local question bank.", err);
    return generateQuestions(role, experience, count); // graceful fallback
  }
}

async function aiEvaluateAnswer(question, transcript, durationSeconds) {
  if (!AI_CONFIG.enabled) return Scoring.evaluateAnswer(question, transcript, durationSeconds);
  try {
    const res = await fetch(`${AI_CONFIG.proxyUrl}/api/feedback`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, transcript, durationSeconds })
    });
    const data = await res.json();
    if (!data.scores) throw new Error("malformed response");
    return {
      question: question.q,
      transcript,
      words: Utils.wordCount(transcript),
      fillers: Utils.countFillers(transcript),
      durationSeconds,
      scores: data.scores,
      suggestions: data.suggestions || ["No suggestions returned."],
      source: "ai"
    };
  } catch (err) {
    console.warn("AI feedback unavailable, using local rule-based scoring.", err);
    return Scoring.evaluateAnswer(question, transcript, durationSeconds); // graceful fallback
  }
}
