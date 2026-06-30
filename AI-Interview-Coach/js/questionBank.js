/**
 * Local question bank — works fully offline, no API key required.
 * Each role has questions tagged with difficulty: easy | medium | hard
 * and category, used later for technical-keyword scoring.
 */
const QUESTION_BANK = {
  developer: [
    { q: "Tell me about yourself and your journey as a developer.", cat: "general", difficulty: "easy", keywords: ["project", "experience", "learn", "build"] },
    { q: "What is the difference between let, var, and const in JavaScript?", cat: "technical", difficulty: "easy", keywords: ["scope", "hoisting", "block", "reassign", "const"] },
    { q: "Explain how the event loop works in JavaScript.", cat: "technical", difficulty: "hard", keywords: ["call stack", "queue", "asynchronous", "callback", "microtask"] },
    { q: "What is the difference between SQL and NoSQL databases?", cat: "technical", difficulty: "medium", keywords: ["schema", "relational", "scalability", "document", "table"] },
    { q: "Describe a challenging bug you fixed and how you approached it.", cat: "behavioral", difficulty: "medium", keywords: ["debug", "root cause", "test", "fix", "log"] },
    { q: "What are the principles of object-oriented programming?", cat: "technical", difficulty: "medium", keywords: ["encapsulation", "inheritance", "polymorphism", "abstraction"] },
    { q: "How do you ensure your code is maintainable and readable?", cat: "technical", difficulty: "medium", keywords: ["clean code", "naming", "comments", "test", "review"] },
    { q: "Explain the difference between REST and GraphQL APIs.", cat: "technical", difficulty: "hard", keywords: ["endpoint", "query", "overfetching", "schema", "resolver"] },
    { q: "How do you handle version control conflicts in Git?", cat: "technical", difficulty: "easy", keywords: ["merge", "rebase", "branch", "conflict", "commit"] },
    { q: "Where do you see yourself in the next two years?", cat: "general", difficulty: "easy", keywords: ["growth", "learn", "goal", "team"] }
  ],
  web: [
    { q: "Tell me about yourself and your experience with web development.", cat: "general", difficulty: "easy", keywords: ["html", "css", "javascript", "project"] },
    { q: "Explain CSS Flexbox and when you would use it.", cat: "technical", difficulty: "easy", keywords: ["flex", "axis", "align", "justify", "wrap"] },
    { q: "What is the difference between CSS Grid and Flexbox?", cat: "technical", difficulty: "medium", keywords: ["grid", "two-dimensional", "row", "column", "flex"] },
    { q: "How does the browser rendering pipeline work?", cat: "technical", difficulty: "hard", keywords: ["dom", "cssom", "layout", "paint", "render tree"] },
    { q: "What is responsive web design and how do you implement it?", cat: "technical", difficulty: "medium", keywords: ["media query", "breakpoint", "viewport", "mobile-first"] },
    { q: "Explain the difference between var, let, const, and closures.", cat: "technical", difficulty: "medium", keywords: ["closure", "scope", "function", "block"] },
    { q: "How do you optimize a website's performance and load time?", cat: "technical", difficulty: "hard", keywords: ["lazy load", "minify", "cache", "compress", "cdn"] },
    { q: "What accessibility (a11y) practices do you follow?", cat: "technical", difficulty: "medium", keywords: ["aria", "alt text", "contrast", "keyboard", "semantic"] },
    { q: "Describe a website you built that you're proud of.", cat: "behavioral", difficulty: "easy", keywords: ["design", "build", "challenge", "user"] },
    { q: "Where do you see your front-end career heading?", cat: "general", difficulty: "easy", keywords: ["learn", "framework", "growth"] }
  ],
  hr: [
    { q: "Tell me about yourself.", cat: "general", difficulty: "easy", keywords: ["background", "experience", "strength"] },
    { q: "Why do you want to work for this company?", cat: "behavioral", difficulty: "easy", keywords: ["mission", "culture", "value", "growth"] },
    { q: "Describe a time you handled conflict with a coworker.", cat: "behavioral", difficulty: "medium", keywords: ["conflict", "communication", "resolve", "listen"] },
    { q: "What are your greatest strengths and weaknesses?", cat: "general", difficulty: "easy", keywords: ["strength", "weakness", "improve", "self-aware"] },
    { q: "How do you handle pressure and tight deadlines?", cat: "behavioral", difficulty: "medium", keywords: ["prioritize", "plan", "calm", "deadline"] },
    { q: "Tell me about a time you showed leadership.", cat: "behavioral", difficulty: "medium", keywords: ["lead", "team", "initiative", "responsibility"] },
    { q: "Where do you see yourself in five years?", cat: "general", difficulty: "easy", keywords: ["goal", "growth", "career"] },
    { q: "Why should we hire you over other candidates?", cat: "behavioral", difficulty: "hard", keywords: ["unique", "value", "skill", "fit"] },
    { q: "How do you handle feedback or criticism?", cat: "behavioral", difficulty: "easy", keywords: ["feedback", "improve", "open", "listen"] },
    { q: "Do you have any questions for us?", cat: "general", difficulty: "easy", keywords: ["question", "curious", "role"] }
  ],
  data: [
    { q: "Tell me about yourself and your experience with data analysis.", cat: "general", difficulty: "easy", keywords: ["data", "analysis", "tool", "insight"] },
    { q: "What is the difference between supervised and unsupervised learning?", cat: "technical", difficulty: "medium", keywords: ["label", "cluster", "regression", "classification"] },
    { q: "Explain the difference between JOIN types in SQL.", cat: "technical", difficulty: "medium", keywords: ["inner join", "left join", "outer join", "key"] },
    { q: "How do you handle missing or dirty data in a dataset?", cat: "technical", difficulty: "medium", keywords: ["null", "impute", "clean", "outlier"] },
    { q: "What is the difference between correlation and causation?", cat: "technical", difficulty: "medium", keywords: ["correlation", "causation", "variable", "bias"] },
    { q: "Describe a data project where your analysis drove a decision.", cat: "behavioral", difficulty: "medium", keywords: ["insight", "decision", "stakeholder", "impact"] },
    { q: "What visualization tools have you used and why?", cat: "technical", difficulty: "easy", keywords: ["chart", "dashboard", "tableau", "visualization"] },
    { q: "Explain what a p-value tells you in hypothesis testing.", cat: "technical", difficulty: "hard", keywords: ["p-value", "hypothesis", "significance", "statistic"] },
    { q: "How do you ensure the accuracy of your analysis?", cat: "technical", difficulty: "medium", keywords: ["validate", "check", "test", "accuracy"] },
    { q: "Where do you see your data career heading?", cat: "general", difficulty: "easy", keywords: ["learn", "growth", "machine learning"] }
  ],
  marketing: [
    { q: "Tell me about yourself and your marketing background.", cat: "general", difficulty: "easy", keywords: ["campaign", "brand", "strategy", "experience"] },
    { q: "How do you measure the success of a marketing campaign?", cat: "technical", difficulty: "medium", keywords: ["kpi", "roi", "conversion", "metric"] },
    { q: "Describe a campaign you ran that didn't go as planned.", cat: "behavioral", difficulty: "medium", keywords: ["learn", "adapt", "mistake", "result"] },
    { q: "What's the difference between SEO and SEM?", cat: "technical", difficulty: "easy", keywords: ["organic", "paid", "keyword", "ranking"] },
    { q: "How do you identify and understand a target audience?", cat: "technical", difficulty: "medium", keywords: ["persona", "research", "segment", "audience"] },
    { q: "How do you stay updated with marketing trends?", cat: "general", difficulty: "easy", keywords: ["trend", "learn", "social media", "read"] },
    { q: "Describe your experience with social media marketing.", cat: "technical", difficulty: "easy", keywords: ["content", "engagement", "platform", "post"] },
    { q: "How would you market a product with a very limited budget?", cat: "behavioral", difficulty: "hard", keywords: ["budget", "creative", "organic", "partnership"] },
    { q: "What tools do you use for analytics and reporting?", cat: "technical", difficulty: "medium", keywords: ["analytics", "report", "dashboard", "data"] },
    { q: "Why are you interested in marketing as a career?", cat: "general", difficulty: "easy", keywords: ["passion", "creative", "communication"] }
  ]
};

const ROLE_META = {
  developer: { label: "Software Developer", icon: "💻" },
  web: { label: "Web Developer", icon: "🌐" },
  hr: { label: "HR", icon: "🤝" },
  data: { label: "Data Analyst", icon: "📊" },
  marketing: { label: "Marketing", icon: "📣" }
};

/**
 * Pick N questions for a role, filtered/weighted by difficulty level.
 * difficulty: "fresher" -> easy/medium bias, "experienced" -> medium/hard bias
 */
function generateQuestions(role, experience, count = 5) {
  const pool = QUESTION_BANK[role] || QUESTION_BANK.developer;
  const weight = { easy: 1, medium: 1, hard: 1 };
  if (experience === "fresher") { weight.easy = 3; weight.medium = 2; weight.hard = 0.5; }
  else { weight.hard = 3; weight.medium = 2; weight.easy = 0.7; }

  const weighted = [];
  pool.forEach(item => {
    const w = Math.round(weight[item.difficulty] * 10);
    for (let i = 0; i < w; i++) weighted.push(item);
  });

  const chosen = [];
  const used = new Set();
  let attempts = 0;
  while (chosen.length < Math.min(count, pool.length) && attempts < 500) {
    attempts++;
    const pick = weighted[Math.floor(Math.random() * weighted.length)];
    if (!used.has(pick.q)) {
      used.add(pick.q);
      chosen.push(pick);
    }
  }
  return chosen;
}
