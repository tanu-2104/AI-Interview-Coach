# 🎤 AI Interview Coach

A voice-first mock interview web app. Pick a role, answer spoken questions, and get
instant feedback on grammar, confidence, completeness, technical accuracy and
communication — all in the browser, **no database, no sign-up**.

## Features

- 5 interview roles: Software Developer, Web Developer, HR, Data Analyst, Marketing
- Experience level, difficulty, language (English/Hindi) and question-count setup
- Voice answers via the Web Speech API (with a manual text fallback)
- Optional text-to-speech for the AI reading questions aloud
- Rule-based scoring engine (no API key required) — grammar proxy, filler-word
  detection, pacing, completeness and technical keyword coverage
- Animated score dashboard with progress rings, bars and a Chart.js breakdown
- Downloadable PDF interview report (jsPDF) and a "copy feedback" shortcut
- Fully client-side — answers and scores live only in `sessionStorage`

## Run it

No build step needed. Just open `index.html` in Chrome (desktop or Android) for the
best Web Speech API support, or serve the folder with any static server:

```bash
npx serve .
```

## Project structure

```
index.html        Landing page + role & setup selection
interview.html     Voice interview screen
result.html        Score dashboard, feedback, PDF export
about.html          How it works

css/                Styles (variables, base, per-page, animations, responsive)
js/                 App logic (question bank, speech, scoring, page controllers)
api/ai.js           Swap-in hook for a real LLM (OpenAI/Anthropic) later
```

## Going live with a real AI

By default everything runs on local logic — no setup, no key, works offline.
A real Claude-powered mode is now built in:

1. `cd server && npm install`
2. Copy `server/.env.example` to `server/.env` and add your Anthropic API key
3. Start the proxy: `node server.js` (keep this terminal running during your demo)
4. In `api/ai.js`, set `AI_CONFIG.enabled = true`
5. Reload the app — questions and feedback now come from Claude via your local
   proxy, which keeps the API key off the browser/client entirely

If the proxy isn't running or a request fails, the app automatically falls back
to the local rule-based logic — so a flaky network or forgotten `npm install`
won't break a live demo.

## Tech stack

Frontend: HTML, CSS, vanilla JavaScript
Libraries: Chart.js, jsPDF (via CDN)
Browser APIs: SpeechRecognition, SpeechSynthesis
Database: ❌ none — everything runs in the browser
