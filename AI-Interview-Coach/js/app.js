(function () {
  const state = { role: "developer", experience: "fresher", difficulty: "easy", language: "en-IN", count: 5 };

  // ---- Render role cards ----
  const roleGrid = document.getElementById("roleGrid");
  Object.entries(ROLE_META).forEach(([key, meta]) => {
    const card = document.createElement("button");
    card.className = "role-card" + (key === state.role ? " selected" : "");
    card.dataset.role = key;
    card.innerHTML = `<div class="icon">${meta.icon}</div><div class="name">${meta.label}</div>`;
    card.addEventListener("click", () => {
      state.role = key;
      document.querySelectorAll(".role-card").forEach(c => c.classList.remove("selected"));
      card.classList.add("selected");
      document.getElementById("selectedRoleLabel").textContent = meta.label;
    });
    roleGrid.appendChild(card);
  });

  // ---- Pill groups (experience / difficulty / language / count) ----
  document.querySelectorAll(".pill-group").forEach(group => {
    const key = group.dataset.group;
    group.querySelectorAll(".pill").forEach(pill => {
      pill.addEventListener("click", () => {
        group.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        state[key] = key === "count" ? parseInt(pill.dataset.value, 10) : pill.dataset.value;
      });
    });
  });

  // ---- Speech support check ----
  const supported = !!(window.SpeechRecognition || window.webkitSpeechRecognition);
  if (!supported) {
    document.getElementById("speechWarning").style.display = "block";
  }

  // ---- Resume upload (optional) ----
  const resumeFileInput = document.getElementById("resumeFile");
  const resumeFileBtn = document.getElementById("resumeFileBtn");
  const resumeFileName = document.getElementById("resumeFileName");
  const resumeParsing = document.getElementById("resumeParsing");
  const resumeTextArea = document.getElementById("resumeText");

  if (window["pdfjsLib"]) {
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
  }

  async function extractPdfText(file) {
    const buffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: buffer }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map(item => item.str).join(" ") + "\n";
    }
    return text;
  }

  resumeFileBtn.addEventListener("click", () => resumeFileInput.click());
  resumeFileInput.addEventListener("change", async () => {
    const file = resumeFileInput.files[0];
    if (!file) return;
    resumeFileName.style.display = "inline-flex";
    resumeFileName.textContent = file.name;

    if (file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf")) {
      if (!window["pdfjsLib"]) {
        resumeTextArea.placeholder = "PDF reader failed to load — please paste your resume text instead.";
        return;
      }
      resumeParsing.style.display = "inline-flex";
      try {
        const text = await extractPdfText(file);
        resumeTextArea.value = text.trim();
      } catch (err) {
        resumeTextArea.placeholder = "Couldn't read that PDF — try a different file or paste your resume text.";
      } finally {
        resumeParsing.style.display = "none";
      }
    } else {
      const reader = new FileReader();
      reader.onload = (e) => { resumeTextArea.value = e.target.result; };
      reader.readAsText(file);
    }
  });

  // ---- Start interview ----
  document.getElementById("startBtn").addEventListener("click", async () => {
    const startBtn = document.getElementById("startBtn");
    const originalLabel = startBtn.textContent;
    startBtn.disabled = true;
    startBtn.innerHTML = `<span class="loader"></span> Preparing questions…`;

    const baseCount = Math.max(state.count - 2, 2); // leave room for resume-based questions
    let questions = await aiGenerateQuestions(state.role, state.experience, baseCount);
    const resumeQs = generateResumeQuestions(resumeTextArea.value, state.count - baseCount);
    if (resumeQs.length) questions = [...questions, ...resumeQs];

    Utils.saveSession("interviewSetup", state);
    Utils.saveSession("interviewQuestions", questions);
    Utils.saveSession("interviewResults", []); // reset previous run
    window.location.href = "interview.html";
  });
})();
