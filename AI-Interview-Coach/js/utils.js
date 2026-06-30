const Utils = {
  saveSession(key, value) {
    sessionStorage.setItem(key, JSON.stringify(value));
  },
  loadSession(key, fallback = null) {
    try {
      const raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  },
  clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  },
  formatTime(totalSeconds) {
    const m = Math.floor(totalSeconds / 60).toString().padStart(2, "0");
    const s = Math.floor(totalSeconds % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  },
  wordCount(text) {
    return (text || "").trim().split(/\s+/).filter(Boolean).length;
  },
  countFillers(text) {
    const fillers = ["um", "umm", "uh", "uhh", "like", "you know", "actually", "basically", "literally"];
    const lower = (text || "").toLowerCase();
    let count = 0;
    fillers.forEach(f => {
      const re = new RegExp(`\\b${f}\\b`, "g");
      const m = lower.match(re);
      if (m) count += m.length;
    });
    return count;
  },
  scoreToStars(score100) {
    const stars = Math.round((score100 / 100) * 5);
    return "⭐".repeat(stars) + "☆".repeat(5 - stars);
  },
  scoreColor(score) {
    if (score >= 80) return "var(--good)";
    if (score >= 50) return "var(--accent-warm)";
    return "var(--danger)";
  }
};
