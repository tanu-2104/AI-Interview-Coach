/**
 * Maps resume keywords/skills to targeted follow-up questions.
 * Used to generate a couple of extra, resume-aware questions
 * on top of the role-based question bank.
 */
const RESUME_SKILL_QUESTIONS = [
  { keyword: "react", q: "I see you've worked with React — how do you manage state in larger applications?", cat: "technical", difficulty: "medium", keywords: ["state", "hook", "context", "redux", "component"] },
  { keyword: "node", q: "Tell me about a backend system you built using Node.js.", cat: "technical", difficulty: "medium", keywords: ["api", "server", "express", "async", "database"] },
  { keyword: "python", q: "Walk me through a Python project on your resume and the problem it solved.", cat: "technical", difficulty: "medium", keywords: ["script", "library", "data", "function", "module"] },
  { keyword: "sql", q: "Your resume mentions SQL — describe a complex query or data problem you solved with it.", cat: "technical", difficulty: "medium", keywords: ["join", "query", "index", "database", "optimize"] },
  { keyword: "machine learning", q: "Tell me about a machine learning project from your resume, including the model and outcome.", cat: "technical", difficulty: "hard", keywords: ["model", "accuracy", "train", "feature", "dataset"] },
  { keyword: "aws", q: "I noticed AWS on your resume — what services have you used and why?", cat: "technical", difficulty: "medium", keywords: ["ec2", "s3", "lambda", "cloud", "deploy"] },
  { keyword: "leadership", q: "Your resume highlights leadership — describe a time you led a team through a challenge.", cat: "behavioral", difficulty: "medium", keywords: ["lead", "team", "decision", "delegate", "motivate"] },
  { keyword: "marketing", q: "Tell me about a marketing campaign from your resume and how you measured its success.", cat: "technical", difficulty: "medium", keywords: ["campaign", "roi", "conversion", "audience", "metric"] },
  { keyword: "design", q: "Walk me through your design process for a project listed on your resume.", cat: "technical", difficulty: "medium", keywords: ["wireframe", "user", "prototype", "feedback", "process"] },
  { keyword: "data analysis", q: "Tell me about a data analysis project from your resume and the insight it produced.", cat: "technical", difficulty: "medium", keywords: ["insight", "trend", "dashboard", "stakeholder", "data"] },
  { keyword: "project management", q: "Your resume mentions project management — how do you keep a project on schedule?", cat: "behavioral", difficulty: "medium", keywords: ["timeline", "milestone", "risk", "plan", "stakeholder"] },
  { keyword: "internship", q: "Tell me about your internship experience and what you learned from it.", cat: "behavioral", difficulty: "easy", keywords: ["learn", "team", "task", "mentor", "project"] }
];

/**
 * Scans resume text for known keywords and returns matched
 * follow-up questions (deduplicated, capped).
 */
function generateResumeQuestions(resumeText, maxCount = 2) {
  if (!resumeText || !resumeText.trim()) return [];
  const text = resumeText.toLowerCase();
  const matches = RESUME_SKILL_QUESTIONS.filter(item => text.includes(item.keyword));
  // Shuffle lightly so repeated practice runs don't always show the same ones
  for (let i = matches.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [matches[i], matches[j]] = [matches[j], matches[i]];
  }
  return matches.slice(0, maxCount);
}
