# 🎤 AI Interview Coach

> A voice-first mock interview platform that helps you practice realistic interviews directly in your browser — no sign-up, no database, nothing to install.

🔗 **[Live Demo](https://ai-interview-coach-two-nu.vercel.app)** &nbsp;|&nbsp; Built with Vanilla JS, Web Speech API & Claude AI

---

## ✨ Features

- 🎤 **Voice Answers** — Speak your answers out loud; real-time speech-to-text transcription via the Web Speech API
- 🤖 **AI Feedback** — Instant scoring on grammar, confidence, completeness, and technical accuracy
- 📄 **Resume Upload** — Upload your PDF/TXT resume and get tailored follow-up questions based on your skills
- 📊 **Score Dashboard** — Animated score rings, progress bars and a Chart.js breakdown across 5 dimensions
- 📥 **PDF Report** — Download a full personalized interview report with improvement tips
- 🌙 **Dark / Light Mode** — Theme toggle that persists across sessions
- ⏱️ **Countdown Timer** — Per-question countdown (adjusts by difficulty) with visual warnings
- 🔒 **Privacy First** — Runs entirely client-side by default; your answers never leave your browser
- ⚡ **Works Offline** — Rule-based scoring engine works with zero setup and zero API keys
- 🔁 **AI Fallback** — Optional Claude-powered backend with automatic fallback to local scoring if unavailable

---

## 🎯 Interview Roles Supported

| Role | Questions |
|------|-----------|
| 💻 Software Developer | JavaScript, OOP, Git, REST APIs, databases |
| 🌐 Web Developer | HTML, CSS, Flexbox, Grid, performance, accessibility |
| 🤝 HR | Behavioural, situational, communication, conflict |
| 📊 Data Analyst | SQL, statistics, visualisation, ML fundamentals |
| 📣 Marketing | Campaigns, SEO/SEM, analytics, strategy |

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Vanilla JavaScript, HTML5, CSS3 |
| Speech | Web Speech API (SpeechRecognition + SpeechSynthesis) |
| Charts | Chart.js |
| PDF Export | jsPDF |
| Resume Parsing | pdf.js |
| AI Backend | Claude API (claude-sonnet-4-6) via Vercel Serverless Functions |
| Hosting | Vercel |

---

## 📁 Project Structure

```
AI-Interview-Coach/
│
├── index.html              # Landing page + interview setup
├── interview.html          # Voice interview screen
├── result.html             # Score dashboard + feedback
├── about.html              # About the project
│
├── css/
│   ├── variables.css       # Design tokens (colors, fonts, spacing)
│   ├── style.css           # Base/shared styles
│   ├── animations.css      # Waveform, pulse, fade animations
│   ├── home.css            # Landing page styles
│   ├── interview.css       # Interview screen styles
│   ├── result.css          # Results dashboard styles
│   ├── theme.css           # Dark/light mode overrides
│   └── responsive.css      # Mobile breakpoints
│
├── js/
│   ├── app.js              # Landing page logic, setup, resume upload
│   ├── interview.js        # Interview flow, recording, timer
│   ├── result.js           # Score display, charts, PDF export
│   ├── questionBank.js     # Local question bank (50+ questions, 5 roles)
│   ├── scoring.js          # Rule-based scoring engine
│   ├── speech.js           # Web Speech API wrapper
│   ├── aiClient.js         # AI API client (calls /api serverless functions)
│   ├── theme.js            # Dark/light mode toggle
│   └── utils.js            # Shared helpers
│
├── api/
│   ├── questions.js        # Vercel serverless function — AI question generation
│   └── feedback.js         # Vercel serverless function — AI answer evaluation
│
└── data/
    └── resumeQuestions.js  # Resume keyword → follow-up question mapping
```

---

## 🚀 Run Locally

No build step required — just open in Chrome:

```bash
# Clone the repo
git clone https://github.com/tanu-2104/AI-Interview-Coach.git
cd AI-Interview-Coach

# Serve locally (Live Server in VS Code works too)
npx serve .
```

> ⚠️ Open in **Chrome or Edge** for full Web Speech API support. Firefox and Safari don't support `SpeechRecognition`.

---

## 🤖 Enable Real AI Feedback (Optional)

By default the app runs entirely on local rule-based logic — instant, offline, no API key needed.

To enable Claude-powered question generation and feedback:

1. Get a free API key from [console.anthropic.com](https://console.anthropic.com)
2. In your Vercel project → **Settings → Environment Variables**, add:
   ```
   ANTHROPIC_API_KEY = your_key_here
   ```
3. Redeploy the project
4. In `js/aiClient.js`, change:
   ```js
   enabled: false  →  enabled: true
   ```
5. Push the change — done ✅

If a request fails or times out (6s limit), the app silently falls back to local scoring — so the experience never breaks for users.

---

## 📊 How Scoring Works

The rule-based scoring engine (`js/scoring.js`) evaluates each answer across 5 dimensions:

| Dimension | How it's measured |
|-----------|-------------------|
| **Completeness** | Word count vs expected range for difficulty level |
| **Technical** | Keyword coverage from question's expected terms |
| **Grammar** | Sentence structure, average sentence length, filler penalty |
| **Confidence** | Words-per-second pace, filler words, answer length |
| **Communication** | Weighted blend of grammar + completeness + filler count |

Filler words detected: *um, umm, uh, uhh, like, you know, actually, basically, literally*


## 🔮 Upcoming Features

- [ ] Webcam-based emotion detection
- [ ] Hindi language interview support
- [ ] AI-powered question generation per resume
- [ ] Mock group discussion mode
- [ ] Shareable result cards

---

## 🤝 Contributing

Pull requests are welcome! For major changes, please open an issue first to discuss what you'd like to change.

1. Fork the repo
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

[MIT](LICENSE) — free to use, modify and distribute.

---

<p align="center">Built with ❤️ — practice out loud, get better fast.</p>
