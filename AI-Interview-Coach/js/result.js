(function () {
  const setup = Utils.loadSession("interviewSetup", {});
  const results = Utils.loadSession("interviewResults", []);

  if (results.length === 0) {
    window.location.href = "index.html";
    return;
  }

  const agg = Scoring.aggregate(results);
  const tips = Scoring.improvementTips(agg, results);

  document.getElementById("roleLine").textContent =
    `${(ROLE_META[setup.role] || {}).label || "Interview"} • ${setup.experience || ""} • ${results.length} questions answered`;

  // ---- Overall ring ----
  const circumference = 2 * Math.PI * 78;
  const ring = document.getElementById("overallRing");
  ring.setAttribute("stroke-dasharray", circumference);
  requestAnimationFrame(() => {
    const offset = circumference - (agg.overall / 100) * circumference;
    ring.style.strokeDashoffset = offset;
    ring.setAttribute("stroke", Utils.scoreColor(agg.overall));
  });
  document.getElementById("overallScore").textContent = agg.overall;
  document.getElementById("certScore").textContent = `${agg.overall}%`;

  let heading = "Good effort!";
  if (agg.overall >= 85) heading = "Outstanding performance! 🎉";
  else if (agg.overall >= 70) heading = "Strong performance! 👏";
  else if (agg.overall >= 50) heading = "Good effort — keep practicing 💪";
  else heading = "Keep practicing — you'll improve fast 🚀";
  document.getElementById("overallHeading").textContent = heading;

  // ---- Score grid (Confidence / Technical / Communication / Grammar) ----
  const items = [
    { label: "Confidence", value: agg.confidence },
    { label: "Technical", value: agg.technical },
    { label: "Communication", value: agg.communication },
    { label: "Grammar", value: agg.grammar }
  ];
  const grid = document.getElementById("scoreGrid");
  items.forEach(item => {
    const div = document.createElement("div");
    div.className = "score-item";
    div.innerHTML = `
      <div class="label">${item.label}</div>
      <div class="value" style="color:${Utils.scoreColor(item.value)}">${item.value}</div>
      <div class="bar-track"><div class="bar-fill" style="background:${Utils.scoreColor(item.value)}"></div></div>
    `;
    grid.appendChild(div);
    requestAnimationFrame(() => {
      div.querySelector(".bar-fill").style.width = `${item.value}%`;
    });
  });

  // ---- Chart.js breakdown ----
  const ctx = document.getElementById("scoreChart");
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Completeness", "Technical", "Grammar", "Confidence", "Communication"],
      datasets: [{
        data: [agg.completeness, agg.technical, agg.grammar, agg.confidence, agg.communication],
        backgroundColor: ["#5EEAD4", "#FBBF24", "#5EEAD4", "#FBBF24", "#5EEAD4"],
        borderRadius: 8,
        maxBarThickness: 48
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, max: 100, grid: { color: "#25324A" }, ticks: { color: "#8B96AC" } },
        x: { grid: { display: false }, ticks: { color: "#8B96AC" } }
      }
    }
  });

  // ---- Tips ----
  const tipsList = document.getElementById("tipsList");
  tips.forEach(t => {
    const li = document.createElement("li");
    li.textContent = t;
    tipsList.appendChild(li);
  });

  // ---- Per-question feedback ----
  const feedbackList = document.getElementById("feedbackList");
  results.forEach((r, i) => {
    const div = document.createElement("div");
    div.className = "feedback-item";
    div.innerHTML = `
      <div class="fq">Q${i + 1}. ${r.question}</div>
      <div class="ftranscript">"${r.transcript || "(no answer recorded)"}"</div>
      <div class="fscores">
        <span>Overall <b>${r.scores.overall}/100</b></span>
        <span>Confidence <b>${Utils.scoreToStars(r.scores.confidence)}</b></span>
        <span>Grammar <b>${Math.round(r.scores.grammar / 10)}/10</b></span>
        <span>Technical <b>${r.scores.technical}/100</b></span>
        <span>Fillers <b>${r.fillers}</b></span>
      </div>
      <div class="fsuggestions">${r.suggestions.map(s => "✔ " + s).join("&nbsp;&nbsp;")}</div>
    `;
    feedbackList.appendChild(div);
  });

  // ---- Copy feedback ----
  document.getElementById("copyBtn").addEventListener("click", () => {
    const text = results.map((r, i) =>
      `Q${i + 1}. ${r.question}\nAnswer: ${r.transcript}\nScore: ${r.scores.overall}/100\nSuggestions: ${r.suggestions.join("; ")}\n`
    ).join("\n");
    navigator.clipboard.writeText(`AI Interview Coach Report\nOverall Score: ${agg.overall}%\n\n${text}`)
      .then(() => {
        const btn = document.getElementById("copyBtn");
        const original = btn.textContent;
        btn.textContent = "✅ Copied!";
        setTimeout(() => { btn.textContent = original; }, 1800);
      });
  });

  // ---- Download PDF report ----
  document.getElementById("downloadBtn").addEventListener("click", () => {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF({ unit: "pt", format: "a4" });
    const margin = 48;
    let y = margin;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text("AI Interview Coach — Report", margin, y); y += 30;

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Role: ${(ROLE_META[setup.role] || {}).label || "—"}   Experience: ${setup.experience || "—"}`, margin, y); y += 18;
    doc.text(`Overall Score: ${agg.overall}%`, margin, y); y += 18;
    doc.text(`Confidence ${agg.confidence}  |  Technical ${agg.technical}  |  Grammar ${agg.grammar}  |  Communication ${agg.communication}`, margin, y); y += 28;

    doc.setFont("helvetica", "bold");
    doc.text("Improvement Tips:", margin, y); y += 18;
    doc.setFont("helvetica", "normal");
    tips.forEach(t => {
      const lines = doc.splitTextToSize("• " + t, 500);
      doc.text(lines, margin, y); y += lines.length * 14 + 4;
    });
    y += 14;

    doc.setFont("helvetica", "bold");
    doc.text("Question-by-Question Feedback:", margin, y); y += 20;
    doc.setFont("helvetica", "normal");

    results.forEach((r, i) => {
      if (y > 760) { doc.addPage(); y = margin; }
      doc.setFont("helvetica", "bold");
      const qLines = doc.splitTextToSize(`Q${i + 1}. ${r.question}`, 500);
      doc.text(qLines, margin, y); y += qLines.length * 14 + 4;

      doc.setFont("helvetica", "italic");
      const aLines = doc.splitTextToSize(`"${r.transcript || "(no answer)"}"`, 500);
      doc.text(aLines, margin, y); y += aLines.length * 14 + 4;

      doc.setFont("helvetica", "normal");
      doc.text(`Score: ${r.scores.overall}/100   Fillers: ${r.fillers}`, margin, y); y += 16;
      const sLines = doc.splitTextToSize("Suggestions: " + r.suggestions.join("; "), 500);
      doc.text(sLines, margin, y); y += sLines.length * 14 + 18;
    });

    doc.save("interview-report.pdf");
  });
})();
