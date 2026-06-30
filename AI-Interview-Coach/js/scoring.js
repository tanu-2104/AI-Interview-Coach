/**
 * Rule-based feedback engine. No external AI call required —
 * api/ai.js can later replace `evaluateAnswer` with a real LLM call
 * using the same input/output shape.
 */
const Scoring = {
  evaluateAnswer(question, transcript, durationSeconds) {
    const text = (transcript || "").trim();
    const words = Utils.wordCount(text);
    const fillers = Utils.countFillers(text);
    const keywordHits = (question.keywords || []).filter(k =>
      text.toLowerCase().includes(k.toLowerCase())
    ).length;
    const keywordTotal = (question.keywords || []).length || 1;

    // Completeness: based on word count vs expected range for difficulty
    const targetWords = { easy: 40, medium: 60, hard: 80 }[question.difficulty] || 50;
    const completeness = Utils.clamp(Math.round((words / targetWords) * 100), 0, 100);

    // Technical accuracy: keyword coverage (only meaningful for technical Qs)
    let technical;
    if (question.cat === "technical") {
      technical = Utils.clamp(Math.round((keywordHits / keywordTotal) * 100) + 20, 0, 100);
    } else {
      technical = Utils.clamp(60 + (words > 25 ? 20 : 0) - fillers * 3, 0, 100);
    }

    // Grammar proxy: sentence variety + filler penalty + length sanity
    const sentenceCount = (text.match(/[.!?]+/g) || []).length || (words > 0 ? 1 : 0);
    const avgSentenceLen = sentenceCount ? words / sentenceCount : words;
    let grammar = 70;
    if (avgSentenceLen >= 6 && avgSentenceLen <= 25) grammar += 15;
    grammar -= fillers * 4;
    if (words < 8) grammar -= 20;
    grammar = Utils.clamp(Math.round(grammar), 0, 100);

    // Confidence: pace (words/sec), filler penalty, length
    const wps = durationSeconds > 0 ? words / durationSeconds : 0;
    let confidence = 50;
    if (wps >= 1.3 && wps <= 2.8) confidence += 30;
    else if (wps > 0) confidence += 10;
    confidence -= fillers * 5;
    if (words >= 30) confidence += 10;
    confidence = Utils.clamp(Math.round(confidence), 0, 100);

    // Communication: blend of grammar + low fillers + completeness
    const communication = Utils.clamp(
      Math.round(grammar * 0.4 + completeness * 0.35 + (100 - Math.min(fillers * 8, 100)) * 0.25),
      0, 100
    );

    const overall = Math.round(
      (completeness + technical + grammar + confidence + communication) / 5
    );

    const suggestions = [];
    if (fillers > 2) suggestions.push("Avoid filler words like “umm” and “like”.");
    if (words < targetWords * 0.6) suggestions.push("Give a more complete answer with examples.");
    if (wps > 2.8) suggestions.push("Slow down slightly for clarity.");
    if (wps > 0 && wps < 1.0) suggestions.push("Try to speak a bit more fluidly and confidently.");
    if (question.cat === "technical" && keywordHits < keywordTotal / 2) {
      suggestions.push("Include more specific technical terms relevant to the question.");
    }
    if (suggestions.length === 0) suggestions.push("Strong answer — keep this structure and pace.");

    return {
      question: question.q,
      transcript: text,
      words,
      fillers,
      durationSeconds,
      scores: { completeness, technical, grammar, confidence, communication, overall },
      suggestions
    };
  },

  aggregate(results) {
    if (results.length === 0) {
      return { overall: 0, confidence: 0, technical: 0, communication: 0, grammar: 0, completeness: 0 };
    }
    const avg = (key) => Math.round(results.reduce((s, r) => s + r.scores[key], 0) / results.length);
    return {
      overall: avg("overall"),
      confidence: avg("confidence"),
      technical: avg("technical"),
      communication: avg("communication"),
      grammar: avg("grammar"),
      completeness: avg("completeness")
    };
  },

  improvementTips(aggregateScores, results) {
    const tips = [];
    if (aggregateScores.confidence < 70) tips.push("Maintain steady eye contact and speak with conviction.");
    if (aggregateScores.grammar < 70) tips.push("Use shorter, structured sentences to reduce grammar slips.");
    if (aggregateScores.technical < 70) tips.push("Revise core concepts and use precise technical vocabulary.");
    if (aggregateScores.communication < 70) tips.push("Structure answers using a clear beginning, middle, and end.");
    const totalFillers = results.reduce((s, r) => s + r.fillers, 0);
    if (totalFillers > results.length) tips.push('Avoid saying "Umm..." — pause silently instead.');
    if (tips.length === 0) tips.push("Great job overall — keep practicing to stay sharp.");
    return tips;
  }
};
